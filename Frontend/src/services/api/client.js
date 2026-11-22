import { API_BASE_URL, REQUEST_TIMEOUT_MS, isApiConfigured } from './config.js';
import { ApiError } from './errors.js';

// Laravel responde los errores de validación como { errors: { campo: ['mensaje', ...] } }.
// Nos quedamos con el primer mensaje de cada campo.
function extractFieldErrors(body) {
  const result = {};
  const errors = body?.errors;
  if (errors && typeof errors === 'object') {
    Object.entries(errors).forEach(([field, messages]) => {
      result[field] = Array.isArray(messages) ? messages[0] : String(messages);
    });
  }
  return result;
}

export async function apiRequest(path, { method = 'GET', body, headers = {} } = {}) {
  if (!isApiConfigured) throw new ApiError('not_configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (err) {
    throw new ApiError(err?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    clearTimeout(timer);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null; // la respuesta no era JSON
  }

  if (response.ok) return data;

  if (response.status === 422) {
    throw new ApiError('validation', { status: 422, fieldErrors: extractFieldErrors(data) });
  }
  if (response.status === 429) throw new ApiError('rate_limit', { status: 429 });
  throw new ApiError('server', { status: response.status });
}