// Clave única por intento de envío. Si la persona hace doble clic o la red se corta
// y reintenta, se reutiliza la MISMA clave y el servidor no crea dos solicitudes.
export function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}