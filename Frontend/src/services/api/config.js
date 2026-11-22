// La dirección del backend viene de una variable de entorno (.env.local).
// Así el mismo código funciona en tu computador y en producción.
const rawBase = import.meta.env.VITE_API_BASE_URL ?? '';

export const API_BASE_URL = rawBase.replace(/\/+$/, ''); // quita "/" finales
export const REQUEST_TIMEOUT_MS = 15000;
export const isApiConfigured = API_BASE_URL !== '';