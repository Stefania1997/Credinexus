import { Link } from 'react-router-dom';
import { useFormContext, get } from 'react-hook-form';
import { TextField } from '../fields.jsx';
import OptionBox from '../OptionBox.jsx';

const PREFERENCES = [
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'telefono', label: 'Teléfono' },
  { id: 'correo', label: 'Correo electrónico' },
];

export default function StepContact() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();
  const isCompany = watch('clientType') === 'empresa';
  const prefError = get(errors, 'contactPreference')?.message;
  const consentError = get(errors, 'privacyConsent')?.message;

  return (
    <div className="relative space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {isCompany ? (
          <>
            <TextField name="companyName" label="Nombre de la empresa" required autoComplete="organization" />
            <TextField name="contactName" label="Nombre de contacto" required autoComplete="name" />
          </>
        ) : (
          <TextField name="fullName" label="Nombre" required autoComplete="name" className="sm:col-span-2" />
        )}
        <TextField
          name="phone"
          label="Teléfono"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+56 9 1234 5678"
        />
        <TextField
          name="email"
          label="Correo electrónico"
          required
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nombre@correo.cl"
        />
      </div>

      <fieldset aria-describedby={prefError ? 'pref-error' : undefined}>
        <legend className="mb-2 text-[13px] font-bold text-navy">
          ¿Cómo prefieres que te contactemos?
          <span aria-hidden="true"> *</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {PREFERENCES.map((pref) => (
            <OptionBox key={pref.id} size="md" value={pref.id} registration={register('contactPreference')}>
              {pref.label}
            </OptionBox>
          ))}
        </div>
        {prefError && (
          <p id="pref-error" role="alert" className="mt-2 text-[13px] font-medium text-danger">
            {prefError}
          </p>
        )}
      </fieldset>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-navy"
            aria-invalid={Boolean(consentError)}
            aria-describedby={consentError ? 'consent-error' : undefined}
            {...register('privacyConsent')}
          />
          <span className="text-sm leading-relaxed text-charcoal">
            Acepto la{' '}
            <Link to="/privacidad" target="_blank" rel="noopener" className="font-semibold text-navy underline underline-offset-2">
              Política de Privacidad
            </Link>{' '}
            y autorizo a CrediNexus a usar los datos para gestionar y responder mi solicitud.
          </span>
        </label>
        {consentError && (
          <p id="consent-error" role="alert" className="mt-2 text-[13px] font-medium text-danger">
            {consentError}
          </p>
        )}
      </div>

      {/* Campo trampa anti-bots: invisible para personas. Si llega con contenido, el servidor descarta la solicitud */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No completar este campo
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            data-form-type="other"
            {...register('trapField')}
          />
        </label>
      </div>
    </div>
  );
}