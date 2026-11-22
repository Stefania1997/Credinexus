import { useFormContext, get } from 'react-hook-form';
import OptionBox from '../OptionBox.jsx';
import { getServiceOptions } from '../../../data/services.js';

export default function StepService() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const clientType = watch('clientType');
  const error = get(errors, 'service')?.message;
  const options = getServiceOptions(clientType);

  return (
    <div>
      <div
        role="radiogroup"
        aria-labelledby="form-step-title"
        aria-describedby={error ? 'service-error' : undefined}
        className="grid gap-[15px] sm:grid-cols-2"
      >
        {options.map((service) => (
          <OptionBox
            key={service.id}
            value={service.id}
            registration={register('service', {
              // Cada servicio tiene sus propias preguntas: se descartan las del servicio anterior
              onChange: () => setValue('details', {}),
            })}
          >
            {service.label}
          </OptionBox>
        ))}
      </div>
      {error && (
        <p id="service-error" role="alert" className="mt-3 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}