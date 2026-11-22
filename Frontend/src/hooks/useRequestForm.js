import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildSolicitudUrl } from '../utils/formIntent.js';

// Devuelve una función que lleva a la página de solicitud.
// requestForm() → /solicitud
// requestForm({ clientType: 'empresa' }) → /solicitud?tipo=empresa
export default function useRequestForm() {
  const navigate = useNavigate();
  return useCallback((options = {}) => navigate(buildSolicitudUrl(options)), [navigate]);
}