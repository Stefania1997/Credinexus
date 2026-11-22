import { z } from 'zod';
import { SERVICES, OTHER_SERVICE } from '../data/services.js';
import { getDetailFields } from '../data/formFields.js';

const CLIENT_TYPE_IDS = Object.keys(SERVICES);
const MAX_TEXT = 200;
const MAX_LONG_TEXT = 1000;

// ── Paso 1: tipo de cliente ────────────────────────────────────────────────
export const clientTypeSchema = z.enum(CLIENT_TYPE_IDS, {
  error: 'Selecciona para quién buscas la solución.',
});

// ── Paso 2: servicio (debe pertenecer al tipo de cliente elegido) ──────────
export const serviceSchema = (clientType) => {
  const validIds = [...(SERVICES[clientType] ?? []).map((s) => s.id), OTHER_SERVICE.id];
  return z.string().refine((value) => validIds.includes(value), {
    error: 'Selecciona el servicio que necesitas.',
  });
};

// ── Paso 3: detalles (se generan desde formFields.js) ──────────────────────
const REQUIRED_MSG = 'Este campo es obligatorio.';

function buildFieldSchema(field) {
  switch (field.type) {
    case 'select': {
      let base = z.string().refine((v) => v === '' || field.options.includes(v), {
        error: 'Selecciona una opción de la lista.',
      });
      // Respuesta que impide continuar (por ejemplo, estar en DICOM)
      if (field.blocksOn) {
        base = base.refine((v) => v !== field.blocksOn, { error: field.blockMessage });
      }
      return field.required ? base.refine((v) => v !== '', { error: REQUIRED_MSG }) : base.optional();
    }
    case 'checkboxes': {
      const base = z.array(z.string().refine((v) => field.options.includes(v)));
      return field.required ? base.min(1, 'Selecciona al menos una opción.') : base.optional();
    }
    case 'money': {
      const base = z
        .string()
        .trim()
        .max(MAX_TEXT, 'El texto es demasiado largo.')
        .refine((v) => v === '' || /\d/.test(v), { error: 'Ingresa un monto con números.' });
      return field.required ? base.refine((v) => v !== '', { error: REQUIRED_MSG }) : base.optional();
    }
    case 'textarea': {
      const base = z.string().trim().max(MAX_LONG_TEXT, `Máximo ${MAX_LONG_TEXT} caracteres.`);
      return field.required ? base.min(1, REQUIRED_MSG) : base.optional();
    }
    default: {
      // text
      const base = z.string().trim().max(MAX_TEXT, 'El texto es demasiado largo.');
      return field.required ? base.min(1, REQUIRED_MSG) : base.optional();
    }
  }
}

export function buildDetailsSchema(service) {
  const shape = {};
  getDetailFields(service).forEach((field) => {
    shape[field.name] = buildFieldSchema(field);
  });
  return z.object(shape);
}

// ── Paso 4: contacto ───────────────────────────────────────────────────────
const name = (label) =>
  z.string().trim().min(2, `Ingresa ${label}.`).max(MAX_TEXT, 'El texto es demasiado largo.');

const baseContact = {
  phone: z
    .string()
    .trim()
    .refine((v) => /^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 12, {
      error: 'Ingresa un teléfono válido (ej: +56 9 1234 5678).',
    }),
  email: z.email('Ingresa un correo válido.').max(MAX_TEXT, 'El correo es demasiado largo.'),
  contactPreference: z.enum(['whatsapp', 'telefono', 'correo'], {
    error: 'Elige cómo prefieres que te contactemos.',
  }),
  privacyConsent: z.literal(true, { error: 'Debes aceptar la Política de Privacidad para continuar.' }),
};

export const getContactSchema = (clientType) =>
  clientType === 'empresa'
    ? z.object({
        companyName: name('el nombre de la empresa'),
        contactName: name('el nombre de la persona de contacto'),
        ...baseContact,
      })
    : z.object({
        fullName: name('tu nombre completo'),
        ...baseContact,
      });

// ── Utilidad: convierte los errores de Zod en { campo: 'mensaje' } ─────────
// Solo conserva el primer error de cada campo.
export function issuesToErrors(error) {
  const errors = {};
  error.issues.forEach((issue) => {
    const key = issue.path[0] ?? '_form';
    if (!(key in errors)) errors[key] = issue.message;
  });
  return errors;
}