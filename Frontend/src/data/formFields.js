// ─────────────────────────────────────────────────────────────────────────────
// Preguntas del PASO 3 ("Ayúdanos a comprender tu solicitud").
// Todo se define como datos: el formulario y la validación (Zod) se generan desde aquí.
//
// Tipos de campo:
//   select     → lista desplegable con "Selecciona"
//   text       → texto corto
//   money      → texto con teclado numérico; exige al menos un dígito
//   textarea   → texto largo
//   checkboxes → varias opciones
//
// Propiedades opcionales de un campo:
//   blocksOn / blockMessage → si la respuesta es `blocksOn`, no se puede continuar
//                             y se muestra `blockMessage` en rojo.
//
// Las claves de DETAIL_FIELDS son los `id` de data/services.js.
// ─────────────────────────────────────────────────────────────────────────────

const yesNo = ['Sí', 'No'];

// Antecedentes comerciales. Si la respuesta es "Sí", el formulario no permite continuar.
  const DICOM_BLOCK_MESSAGE =
  'Por ahora no podemos continuar con esta solicitud. Las instituciones financieras suelen exigir no tener deudas impagas vigentes en DICOM para aprobar un crédito.'; 

const commercialRecords = {
  name: 'commercial_records',
  label: '¿Estás en DICOM actualmente?',
  type: 'select',
  required: true,
  options: ['No', 'Sí', 'No estoy seguro/a'],
  blocksOn: 'Sí',
  blockMessage: DICOM_BLOCK_MESSAGE,
};

const description = (label, required = false) => ({
  name: 'description',
  label,
  type: 'textarea',
  required,
  placeholder: 'Escribe aquí con tus palabras',
});

export const DETAIL_FIELDS = {
  // ── Personas ────────────────────────────────────────────────────────────
  kit_basico_bancario: [
    commercialRecords,
    description('Cuéntanos brevemente qué necesitas'),
  ],
  hipotecario: [
    {
      name: 'goal',
      label: '¿Qué necesitas realizar?',
      type: 'select',
      required: true,
      options: [
        'Comprar una vivienda',
        'Comprar para inversión',
        'Refinanciar mi crédito hipotecario',
        'Consultar otra alternativa',
      ],
    },
    { name: 'property_value', label: 'Valor aproximado de la propiedad', type: 'money', required: true, placeholder: 'Ej: 90.000.000' },
    {
      name: 'has_down_payment',
      label: '¿Cuentas con ahorro para el pie?',
      type: 'select',
      required: true,
      options: ['Sí', 'No', 'Estoy en proceso de reunirlo'],
    },
    {
      name: 'has_mortgage',
      label: '¿Actualmente tienes un crédito hipotecario?',
      type: 'select',
      required: true,
      options: yesNo,
    },
    commercialRecords,
  ],
  consumo: [
    {
      name: 'goal',
      label: '¿Cuál es el objetivo del crédito?',
      type: 'select',
      required: true,
      options: [
        'Proyecto personal',
        'Consolidar o reorganizar deudas',
        'Salud o educación',
        'Vehículo',
        'Remodelación del hogar',
        'Otro',
      ],
    },
    { name: 'amount', label: '¿Qué monto aproximado necesitas?', type: 'money', required: true, placeholder: 'Ej: 5.000.000' },
    {
      name: 'has_other_credits',
      label: '¿Tienes otros créditos vigentes?',
      type: 'select',
      required: true,
      options: yesNo,
    },
    commercialRecords,
  ],
  seguros_personales: [
    {
      name: 'protect',
      label: '¿Qué deseas proteger?',
      type: 'select',
      required: true,
      options: ['Vida', 'Salud', 'Vehículo', 'Hogar', 'Otro'],
    },
    {
      name: 'insurance_status',
      label: '¿Buscas contratar un seguro nuevo o mejorar uno que ya tienes?',
      type: 'select',
      required: true,
      options: ['Contratar un seguro nuevo', 'Mejorar o revisar el que ya tengo'],
    },

  ],

  // ── Empresas ────────────────────────────────────────────────────────────
  financiamiento_empresarial: [
    {
      name: 'goal',
      label: '¿Para qué utilizará la empresa el financiamiento?',
      type: 'select',
      required: true,
      options: [
        'Proyecto de crecimiento o expansión',
        'Inversión en equipos o infraestructura',
        'Reorganizar compromisos financieros',
        'Otro',
      ],
    },
    { name: 'amount', label: '¿Qué monto necesita tu empresa aproximadamente?', type: 'money', required: true, placeholder: 'Ej: 50.000.000' },
    { name: 'industry', label: '¿En qué rubro trabaja tu empresa?', type: 'text', required: false, placeholder: 'Ej: Comercio, construcción, servicios' },
    commercialRecords,
  ],
  creditos_comerciales: [
    {
      name: 'goal',
      label: '¿Para qué necesitas el crédito comercial?',
      type: 'select',
      required: true,
      options: ['Operación del negocio', 'Compra de mercadería o insumos', 'Inversión', 'Otro'],
    },
    { name: 'amount', label: '¿Qué monto aproximado necesitas?', type: 'money', required: true, placeholder: 'Ej: 20.000.000' },
    {
      name: 'has_current_operations',
      label: '¿Tu empresa tiene operaciones de crédito vigentes?',
      type: 'select',
      required: false,
      options: yesNo,
    },
    commercialRecords,
  ],
  capital_trabajo: [
    {
      name: 'goal',
      label: '¿Para qué necesitas ese capital?',
      type: 'select',
      required: true,
      options: ['Pago a proveedores', 'Remuneraciones', 'Compra de inventario', 'Liquidez para la operación', 'Otro'],
    },
    { name: 'amount', label: '¿Qué monto necesitas aproximadamente?', type: 'money', required: true, placeholder: 'Ej: 15.000.000' },
    commercialRecords,
  ],
  seguros_empresas: [
    {
      name: 'protect',
      label: '¿Qué deseas proteger?',
      type: 'checkboxes',
      required: true,
      options: ['Instalaciones', 'Vehículos', 'Responsabilidad civil', 'Trabajadores', 'Equipos y activos', 'Otro'],
    },
    description('Cuéntanos brevemente qué necesitas (opcional)'),
  ],

  // ── Común (opción "Otro" del paso 2, para cualquier tipo de cliente) ────
  otro: [description('Cuéntanos qué necesitas', true)],
};

export const getDetailFields = (service) => DETAIL_FIELDS[service] ?? [];

// Devuelve el mensaje de bloqueo si alguna respuesta impide continuar; si no, null.
export const getBlockingMessage = (service, details = {}) =>
  getDetailFields(service).find((f) => f.blocksOn && details?.[f.name] === f.blocksOn)?.blockMessage ?? null;