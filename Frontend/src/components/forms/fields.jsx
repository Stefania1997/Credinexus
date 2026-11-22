import { useFormContext, get } from 'react-hook-form';
import { ChevronDown } from 'lucide-react';

export const fieldId = (name) => `f-${name.replace(/\./g, '-')}`;

// Envoltorio común: etiqueta, control y mensaje de error accesible
export function Field({ name, label, required, hint, children, className = '' }) {
  const {
    formState: { errors },
  } = useFormContext();
  const error = get(errors, name)?.message;
  const id = fieldId(name);

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[13px] font-bold leading-snug text-navy">
        {label}
        {required && (
          <span aria-hidden="true" className="text-navy">
            {' '}
            *
          </span>
        )}
        {!required && <span className="font-medium text-muted"> (opcional)</span>}
      </label>
      {hint && <p className="-mt-1 mb-2 text-[13px] text-muted">{hint}</p>}
      {children({ id, invalid: Boolean(error), describedBy: error ? `${id}-error` : undefined })}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-medium leading-snug text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ name, label, required, type = 'text', inputMode, autoComplete, placeholder, className, onChange }) {
  const { register } = useFormContext();
  return (
    <Field name={name} label={label} required={required} className={className}>
      {({ id, invalid, describedBy }) => (
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete ?? 'off'}
          placeholder={placeholder}
          aria-required={required || undefined}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="field-input"
          {...register(name, onChange ? { onChange } : undefined)}
        />
      )}
    </Field>
  );
}

export function SelectField({ name, label, required, options, autoComplete, placeholder = 'Selecciona', className }) {
  const { register } = useFormContext();
  return (
    <Field name={name} label={label} required={required} className={className}>
      {({ id, invalid, describedBy }) => (
        <div className="relative">
          <select
            id={id}
            autoComplete={autoComplete ?? 'off'}
            aria-required={required || undefined}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            className="field-input appearance-none pr-11 has-[option[value='']:checked]:text-muted"
            {...register(name)}
          >
            <option value="">{placeholder}</option>
            {options.map((opt) => (
              <option key={opt} value={opt} className="text-navy">
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy"
            strokeWidth={2.25}
          />
        </div>
      )}
    </Field>
  );
}

export function TextAreaField({ name, label, required, placeholder, className }) {
  const { register } = useFormContext();
  return (
    <Field name={name} label={label} required={required} className={className}>
      {({ id, invalid, describedBy }) => (
        <textarea
          id={id}
          rows={4}
          placeholder={placeholder}
          aria-required={required || undefined}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="field-input resize-y py-3"
          {...register(name)}
        />
      )}
    </Field>
  );
}