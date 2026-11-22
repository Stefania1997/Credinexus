import { getClientTypeLabel, getServiceLabel } from '../data/services.js';

// Un valor "vacío" no se envía: no guardamos campos que la persona no llenó.
const isEmpty = (v) => v === '' || v == null || (Array.isArray(v) && v.length === 0);

function cleanAnswers(details = {}) {
  const answers = {};
  Object.entries(details).forEach(([key, value]) => {
    if (isEmpty(value)) return;
    answers[key] = typeof value === 'string' ? value.trim() : value;
  });
  return answers;
}

export function buildSolicitudPayload(values) {
  const isCompany = values.clientType === 'empresa';

  const contact = isCompany
    ? { company_name: values.companyName.trim(), contact_name: values.contactName.trim() }
    : { full_name: values.fullName.trim() };

  return {
    client_type: values.clientType,
    service: values.service,
    answers: cleanAnswers(values.details),
    contact: {
      ...contact,
      email: values.email.trim(),
      phone: values.phone.trim(),
    },
    contact_preference: values.contactPreference,
    privacy_consent: values.privacyConsent === true,
        website: values.trapField ?? '', // campo trampa anti-bots: debe ir vacío (el servidor lo descarta si trae contenido)
    source: 'web',
  };
}

const PREFERENCE_LABELS = { whatsapp: 'WhatsApp', telefono: 'Teléfono', correo: 'Correo electrónico' };

// Resumen legible para la pantalla de confirmación
export function buildSummary(values) {
  return [
    { label: 'Tipo de cliente', value: getClientTypeLabel(values.clientType) },
    { label: 'Servicio', value: getServiceLabel(values.clientType, values.service) },
    { label: 'Contacto preferido', value: PREFERENCE_LABELS[values.contactPreference] ?? '' },
  ].filter((row) => row.value);
}