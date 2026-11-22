import { useFormContext, get } from 'react-hook-form';
import { SelectField, TextField, TextAreaField } from '../fields.jsx';
import OptionBox from '../OptionBox.jsx';
import { getDetailFields } from '../../../data/formFields.js';

// Muestra SOLO las preguntas del servicio elegido, leídas desde src/data/formFields.js
export default function StepDetails() {
  const { watch, register } = useFormContext();
  const service = watch('service');
  const fields = getDetailFields(service);

  return (
    <div key={service} className="space-y-5">
      {fields.map((field) => {
        const name = `details.${field.name}`;

        if (field.type === 'select') {
          return <SelectField key={name} name={name} label={field.label} required={field.required} options={field.options} />;
        }
        if (field.type === 'textarea') {
          return (
            <TextAreaField key={name} name={name} label={field.label} required={field.required} placeholder={field.placeholder} />
          );
        }
        if (field.type === 'checkboxes') {
          return <CheckboxGroup key={name} name={name} field={field} register={register} />;
        }
        return (
          <TextField
            key={name}
            name={name}
            label={field.label}
            required={field.required}
            placeholder={field.placeholder}
            inputMode={field.type === 'money' ? 'numeric' : undefined}
          />
        );
      })}
    </div>
  );
}

function CheckboxGroup({ name, field, register }) {
  const {
    formState: { errors },
  } = useFormContext();
  const error = get(errors, name)?.message;
  const groupId = `${name.replace(/\./g, '-')}-group`;

  return (
    <fieldset aria-describedby={error ? `${groupId}-error` : undefined}>
      <legend className="mb-2 text-[13px] font-bold leading-snug text-navy">
        {field.label}
        {field.required && <span aria-hidden="true"> *</span>}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {field.options.map((option) => (
          <OptionBox key={option} type="checkbox" size="md" value={option} registration={register(name)}>
            {option}
          </OptionBox>
        ))}
      </div>
      {error && (
        <p id={`${groupId}-error`} role="alert" className="mt-2 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}