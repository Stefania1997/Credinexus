// Un solo tipo de error para todo lo que pueda salir mal al enviar.
// `code` dice qué pasó; la pantalla decide qué mostrar según eso.
export class ApiError extends Error {
  constructor(code, { status = null, fieldErrors = {}, message = '' } = {}) {
    super(message || code);
    this.name = 'ApiError';
    this.code = code; // not_configured | network | timeout | validation | rate_limit | server | invalid_response
    this.status = status;
    this.fieldErrors = fieldErrors; // { 'contact.email': 'mensaje', ... }
  }
}

// Mensajes para la persona: claros, sin detalles técnicos.
export function getUserMessage(error) {
  if (!(error instanceof ApiError)) {
    return 'Ocurrió un problema inesperado. Intenta nuevamente en unos minutos.';
  }
  switch (error.code) {
    case 'not_configured':
    case 'network':
      return 'No pudimos conectarnos. Revisa tu conexión e intenta nuevamente.';
    case 'timeout':
      return 'La solicitud tardó demasiado. Intenta nuevamente.';
    case 'validation':
      return 'Revisa los datos ingresados: hay campos que debes corregir.';
    case 'rate_limit':
      return 'Has realizado muchos intentos. Espera un momento e intenta de nuevo.';
    case 'invalid_response':
    case 'server':
    default:
      return 'No pudimos registrar tu solicitud. Intenta nuevamente en unos minutos.';
  }
}