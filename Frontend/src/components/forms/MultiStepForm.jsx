import { useCallback, useEffect, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Check, Loader2 } from 'lucide-react';
import Button from '../common/Button.jsx';
import FormStepHeader from './FormStepHeader.jsx';
import Confirmation from './Confirmation.jsx';
import StepClientType from './steps/StepClientType.jsx';
import StepService from './steps/StepService.jsx';
import StepDetails from './steps/StepDetails.jsx';
import StepContact from './steps/StepContact.jsx';
import { FORM_NOTES } from '../../content/index.js';
import { getBlockingMessage } from '../../data/formFields.js';
import { getClientTypeLabel, getServiceLabel } from '../../data/services.js';
import { validateStep } from '../../validations/validateStep.js';
import { buildSolicitudPayload, buildSummary } from '../../utils/buildPayload.js';
import { createIdempotencyKey } from '../../utils/idempotency.js';
import { ApiError, createSolicitud, getUserMessage } from '../../services/api/index.js';
import { scrollBehavior } from '../../utils/scroll.js';

const TOTAL_STEPS = 4;

const STEP_TITLES = {
  1: '¿Para quién buscas una solución financiera?',
  2: '¿Qué servicio necesitas?',
  3: 'Ayúdanos a comprender tu solicitud',
  4: '¿Cómo podemos contactarte?',
};

const STEP_COMPONENTS = { 1: StepClientType, 2: StepService, 3: StepDetails, 4: StepContact };

const DEFAULT_VALUES = {
  clientType: '',
  service: '',
  details: {},
  fullName: '',
  companyName: '',
  contactName: '',
  phone: '',
  email: '',
  contactPreference: '',
  privacyConsent: false,
  trapField: '',
};

// Si la URL ya trae tipo y servicio, se salta directo a las preguntas; si solo trae tipo, al servicio.
const getInitialStep = (clientType, service) => (clientType && service ? 3 : clientType ? 2 : 1);

// Vista previa de diseño de la confirmación: SOLO en desarrollo (npm run dev) y rotulada.
// Se abre con /solicitud?preview=confirmacion
const devPreview = () =>
  import.meta.env.DEV && new URLSearchParams(window.location.search).get('preview') === 'confirmacion'
    ? {
        code: 'CN-VISTA-PREVIA',
        preview: true,
        summary: [
          { label: 'Tipo de cliente', value: 'Persona natural' },
          { label: 'Servicio', value: 'Crédito hipotecario' },
          { label: 'Contacto preferido', value: 'WhatsApp' },
        ],
      }
    : null;

export default function MultiStepForm({ initialClientType = null, initialService = null, onExit, exitLabel = 'Volver' }) {
  const methods = useForm({
    defaultValues: { ...DEFAULT_VALUES, clientType: initialClientType ?? '', service: initialService ?? '' },
    shouldUnregister: false,
    reValidateMode: 'onChange',
  });
  const { getValues, setError, clearErrors, reset, handleSubmit, watch } = methods;

  const [step, setStep] = useState(() => getInitialStep(initialClientType, initialService));
  const [status, setStatus] = useState('idle'); // idle | loading | error
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(devPreview); // { code, summary, preview } solo tras éxito real

  const cardRef = useRef(null);
  const titleRef = useRef(null);
  const firstRender = useRef(true);
  const attempt = useRef(null); // { key, body }: clave de idempotencia del intento de envío actual

  // Lo que la persona ha elegido hasta ahora
  const watchedClientType = watch('clientType');
  const watchedService = watch('service');
  const watchedDetails = watch('details');

  // "Persona natural · Crédito hipotecario": se muestra sobre el título desde el paso 2
  const selectionLabel =
    step > 1 && watchedClientType
      ? [getClientTypeLabel(watchedClientType), watchedService ? getServiceLabel(watchedClientType, watchedService) : null]
          .filter(Boolean)
          .join(' · ')
      : null;

  // Respuesta que impide continuar (por ejemplo, "Sí" en DICOM): mensaje en rojo y botón desactivado
  const blockingMessage = step === 3 ? getBlockingMessage(watchedService, watchedDetails) : null;

  // Al cambiar de paso: foco en el título y asegurar que la tarjeta se vea completa
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return undefined;
    }
    const raf = requestAnimationFrame(() => {
      titleRef.current?.focus({ preventScroll: true });
      const card = cardRef.current;
      if (!card) return;
      const top = card.getBoundingClientRect().top;
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      if (top < headerH || top > window.innerHeight * 0.6) {
        card.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [step, result]);

  // Valida un paso y muestra sus errores bajo cada campo
  const runValidation = useCallback(
    (n) => {
      clearErrors();
      const entries = Object.entries(validateStep(n, getValues()));
      entries.forEach(([name, message], i) =>
        setError(name, { type: 'validation', message }, { shouldFocus: i === 0 }),
      );
      return entries.length === 0;
    },
    [getValues, clearErrors, setError],
  );

  const goNext = () => {
    if (runValidation(step)) setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  // Pasos 2 a 4: retrocede un paso. Paso 1: sale de la página (vuelve a donde estaba).
  const goBack = () => {
    if (step === 1) {
      onExit?.();
      return;
    }
    clearErrors();
    setStatus('idle');
    setSubmitError('');
    setStep((s) => s - 1);
  };

  // Envío real al backend (nunca simulado)
  const submit = handleSubmit(async () => {
    if (status === 'loading') return;

    // Enter dentro de un paso intermedio: avanza, no envía
    if (step !== TOTAL_STEPS) {
      if (!blockingMessage) goNext();
      return;
    }

    // Antes de enviar se revisan los 4 pasos (así ninguna respuesta bloqueante se salta)
    for (let n = 1; n <= TOTAL_STEPS; n += 1) {
      if (!runValidation(n)) {
        setStep(n);
        return;
      }
    }

    const values = getValues();
    const payload = buildSolicitudPayload(values);
    const body = JSON.stringify(payload);

    // Mismo contenido = misma clave (un reintento no duplica). Contenido distinto = clave nueva.
    if (!attempt.current || attempt.current.body !== body) {
      attempt.current = { key: createIdempotencyKey(), body };
    }

    setStatus('loading');
    setSubmitError('');
    try {
      const response = await createSolicitud(payload, { idempotencyKey: attempt.current.key });
      const summary = buildSummary(values);
      attempt.current = null;
      reset(DEFAULT_VALUES); // no se conservan datos en memoria tras el envío
      setStep(1);
      setStatus('idle');
      setResult({ code: response.requestCode, summary, preview: false });
    } catch (err) {
      setStatus('error');
      setSubmitError(getUserMessage(err instanceof ApiError ? err : null));
    }
  });

  const startOver = () => {
    attempt.current = null;
    reset(DEFAULT_VALUES);
    setResult(null);
    setStep(1);
    setStatus('idle');
  };

  const isLast = step === TOTAL_STEPS;
  const loading = status === 'loading';
  const StepBody = STEP_COMPONENTS[step];

  return (
    <div ref={cardRef} className="scroll-mt-[calc(var(--header-h)+16px)] border border-line border-t-2 border-t-gold bg-white">
      {result ? (
        <Confirmation ref={titleRef} code={result.code} summary={result.summary} preview={result.preview} onReset={startOver} />
      ) : (
        <FormProvider {...methods}>
          <form noValidate onSubmit={submit} aria-busy={loading}>
            <FormStepHeader step={step} total={TOTAL_STEPS} />

            <div className="px-5 pb-7 pt-8 sm:px-8 sm:pb-8 sm:pt-9">
              {selectionLabel && (
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">{selectionLabel}</p>
              )}

              <h2
                id="form-step-title"
                ref={titleRef}
                tabIndex={-1}
                className="mb-5 font-serif text-2xl leading-tight text-navy outline-none sm:text-[32px]"
              >
                {STEP_TITLES[step]}
              </h2>

              <div key={step} className="animate-fade-up">
                <StepBody />
              </div>

              {blockingMessage && (
                <p role="alert" className="mt-5 border border-danger/40 bg-danger/5 px-4 py-3 text-sm font-medium leading-relaxed text-danger">
                  {blockingMessage}
                </p>
              )}

              {submitError && (
                <p role="alert" className="mt-5 border border-danger/40 bg-danger/5 px-4 py-3 text-sm font-medium text-danger">
                  {submitError}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse items-stretch gap-3 border-t border-line px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={goBack}
                disabled={loading}
                className="inline-flex min-h-[44px] items-center justify-center self-center text-[13px] font-semibold text-navy underline underline-offset-4 hover:text-gold-deep disabled:opacity-60 sm:self-auto"
              >
                {step === 1 ? exitLabel : 'Volver'}
              </button>

              {isLast ? (
                <Button type="submit" variant="petrol" disabled={loading} arrow={!loading} fullWidth className="sm:w-auto sm:min-w-[162px]">
                  {loading ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-[18px] w-[18px] animate-spin" />
                      Enviando…
                    </>
                  ) : (
                    'Enviar solicitud'
                  )}
                </Button>
              ) : (
                <Button
                  variant="petrol"
                  onClick={goNext}
                  disabled={Boolean(blockingMessage)}
                  fullWidth
                  className="sm:w-auto sm:min-w-[162px]"
                >
                  Continuar
                </Button>
              )}
            </div>

            {isLast && (
              <div className="border-t border-line px-5 py-4 sm:px-8">
                <p className="text-xs leading-relaxed text-muted">{FORM_NOTES.confirmation}</p>
                {FORM_NOTES.trust.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    {FORM_NOTES.trust.map((item) => (
                      <li key={item} className="flex items-center gap-1.5 text-xs font-semibold text-gold-deep">
                        <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </form>
        </FormProvider>
      )}
    </div>
  );
}