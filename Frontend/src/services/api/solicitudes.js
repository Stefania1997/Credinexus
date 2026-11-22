import { apiRequest } from './client.js';
import { ApiError } from './errors.js';

// Envía la solicitud. Devuelve el código SOLO si el servidor confirmó haberla guardado.
export async function createSolicitud(payload, { idempotencyKey }) {
  const data = await apiRequest('/api/v1/solicitudes', {
    method: 'POST',
    body: payload,
    headers: { 'Idempotency-Key': idempotencyKey },
  });

  const code = data?.data?.request_code;
  if (data?.success !== true || typeof code !== 'string' || code === '') {
    throw new ApiError('invalid_response');
  }
  return { requestCode: code };
}