import {
  Briefcase,
  User,
  Landmark,
  Home,
  Wallet,
  Shield,
  TrendingUp,
  Building2,
  Banknote,
} from 'lucide-react';

// Servicios por tipo de cliente. `id` es el valor que viaja al backend.

export const CLIENT_TYPES = [
  { id: 'persona', label: 'Persona natural', icon: User },
  { id: 'empresa', label: 'Empresa', icon: Briefcase },
];

export const SERVICES = {
  persona: [
    {
      id: 'kit_basico_bancario',
      label: 'Kit básico bancario',
      description: 'Alternativas bancarias básicas según tu perfil y necesidades.', // [CONFIRMAR]
      icon: Landmark,
    },
    {
      id: 'hipotecario',
      label: 'Crédito hipotecario',
      description: 'Compra, inversión inmobiliaria o evaluación de refinanciamiento.',
      icon: Home,
    },
    {
      id: 'consumo',
      label: 'Crédito de consumo',
      description: 'Proyectos personales, consolidación de deudas y otras necesidades.',
      icon: Wallet,
    },
    {
      id: 'seguros_personales',
      label: 'Seguros personales',
      description: 'Vida, salud, vehículos, hogar y otras coberturas.',
      icon: Shield,
    },
  ],
  empresa: [
    {
      id: 'financiamiento_empresarial',
      label: 'Financiamiento empresarial',
      description: 'Alternativas para proyectos, crecimiento e inversiones.',
      icon: TrendingUp,
    },
    {
      id: 'creditos_comerciales',
      label: 'Créditos comerciales',
      description: 'Opciones para empresas y negocios.',
      icon: Building2,
    },
    {
      id: 'capital_trabajo',
      label: 'Capital de trabajo',
      description: 'Apoyo para la liquidez y operación.',
      icon: Banknote,
    },
    {
      id: 'seguros_empresas',
      label: 'Seguros para empresas',
      description: 'Protección de activos, trabajadores y operaciones.',
      icon: Shield,
    },
  ],
};

// Opción "Otro" que se agrega al paso 2 del formulario (no es una tarjeta de Servicios)
export const OTHER_SERVICE = { id: 'otro', label: 'Otro' };

export const getServiceOptions = (clientType) =>
  clientType ? [...SERVICES[clientType], OTHER_SERVICE] : [];

export const getServiceLabel = (clientType, serviceId) =>
  getServiceOptions(clientType).find((s) => s.id === serviceId)?.label ?? '';

export const getClientTypeLabel = (id) => CLIENT_TYPES.find((c) => c.id === id)?.label ?? '';