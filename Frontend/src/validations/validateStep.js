import {
  buildDetailsSchema,
  clientTypeSchema,
  getContactSchema,
  serviceSchema,
  issuesToErrors,
} from './formSchemas.js';
import { getDetailFields } from '../data/formFields.js';

const withPrefix = (errors, prefix) =>
  Object.fromEntries(Object.entries(errors).map(([key, message]) => [`${prefix}${key}`, message]));

// Devuelve { nombreDelCampo: 'mensaje' }. Vacío = el paso es válido.
export function validateStep(step, values) {
  if (step === 1) {
    const result = clientTypeSchema.safeParse(values.clientType || undefined);
    return result.success ? {} : { clientType: result.error.issues[0].message };
  }

  if (step === 2) {
    const result = serviceSchema(values.clientType).safeParse(values.service || '');
    return result.success ? {} : { service: result.error.issues[0].message };
  }

  if (step === 3) {
    const details = { ...(values.details ?? {}) };
    // Las casillas sin marcar no existen en el formulario: las tratamos como lista vacía
    getDetailFields(values.service).forEach((field) => {
      if (field.type === 'checkboxes') details[field.name] = Array.isArray(details[field.name]) ? details[field.name] : [];
    });
    const result = buildDetailsSchema(values.service).safeParse(details);
    return result.success ? {} : withPrefix(issuesToErrors(result.error), 'details.');
  }

  const result = getContactSchema(values.clientType).safeParse({
    fullName: values.fullName,
    companyName: values.companyName,
    contactName: values.contactName,
    phone: values.phone,
    email: values.email,
    contactPreference: values.contactPreference || undefined,
    privacyConsent: values.privacyConsent === true,
  });
  return result.success ? {} : issuesToErrors(result.error);
}