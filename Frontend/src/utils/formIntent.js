import { SERVICES, getServiceOptions } from '../data/services.js';

const CLIENT_TYPE_IDS = Object.keys(SERVICES);

// { clientType: 'persona', service: 'hipotecario' } → '/solicitud?tipo=persona&servicio=hipotecario'
export function buildSolicitudUrl({ clientType, service } = {}) {
  const params = new URLSearchParams();
  if (clientType) params.set('tipo', clientType);
  if (clientType && service) params.set('servicio', service);
  const query = params.toString();
  return query ? `/solicitud?${query}` : '/solicitud';
}

// Lee la URL y devuelve solo valores válidos (si algo no existe, queda en null)
export function parseSolicitudParams(searchParams) {
  const tipo = searchParams.get('tipo');
  const clientType = CLIENT_TYPE_IDS.includes(tipo) ? tipo : null;

  const servicio = searchParams.get('servicio');
  const validService = clientType && getServiceOptions(clientType).some((s) => s.id === servicio);

  return { clientType, service: validService ? servicio : null };
}