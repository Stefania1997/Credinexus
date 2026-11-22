// Textos de apoyo del formulario (se muestran en la página de solicitud)
export const FORM_NOTES = {
  confirmation:
    'Al enviar, confirmas que los datos ingresados son verdaderos y que quieres que te contactemos para revisar tu solicitud.', // [CONFIRMAR]
  trust: ['Sin compromiso'], // [CONFIRMAR] agrega aquí solo lo que CrediNexus pueda cumplir
};

// Lado izquierdo de /solicitud: qué ocurre después de enviar.
// Los íconos se asignan por posición en pages/Solicitud.jsx.
export const FORM_NEXT = {
  title: 'Qué pasa después',
  steps: [
    {
      title: 'Recibimos tu solicitud',
      text: 'Al enviarla verás un código de solicitud como comprobante.',
    },
    {
      title: 'La revisamos',
      text: 'Nuestro equipo revisa la información que nos compartes.',
    },
    {
      title: 'Te contactamos',
      text: 'Nos comunicamos contigo por el canal que elijas: WhatsApp, teléfono o correo.',
    },
  ], // [CONFIRMAR] textos y si se informa algún plazo
};