import { useFormContext, get } from 'react-hook-form';
import OptionBox from '../OptionBox.jsx';
import { CLIENT_TYPES } from '../../../data/services.js';

export default function StepClientType() {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();
  const error = get(errors, 'clientType')?.message;

  return (
    <div>
      <div
        role="radiogroup"
        aria-labelledby="form-step-title"
        aria-describedby={error ? 'clientType-error' : undefined}
        className="grid gap-[15px] sm:grid-cols-2"
      >
        {CLIENT_TYPES.map((type) => (
          <OptionBox
            key={type.id}
            value={type.id}
            icon={type.icon}
            registration={register('clientType', {
              // Al cambiar el tipo de cliente se descartan el servicio y las respuestas de la rama anterior
              onChange: () => {
                setValue('service', '');
                setValue('details', {});
              },
            })}
          >
            {type.label}
          </OptionBox>
        ))}
      </div>
      {error && (
        <p id="clientType-error" role="alert" className="mt-3 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
