// Textos de apoyo del formulario (se muestran en la página de solicitud)
export const FORM_NOTES = {
  confirmation:
    'Al enviar, confirmas que los datos ingresados son verdaderos y que quieres que te contactemos para revisar tu solicitud.', 
  trust: ['Sin compromiso'],
};

// Lado izquierdo de /solicitud: qué ocurre después de enviar.
// Los íconos se asignan por posición en pages/Solicitud.jsx.
export const FORM_NEXT = {
  title: 'Qué pasa después',
  steps: [
    {
      title: 'Recibimos tu solicitud',
      text: 'Una vez enviada, recibirás un mensaje de confirmación indicando que hemos recibido tu solicitud.',
    },
    {
      title: 'La revisamos',
      text: 'Nuestro equipo revisa la información que nos compartes.',
    },
    {
      title: 'Te contactamos',
      text: 'Nos comunicamos contigo por el canal que elijas: WhatsApp, teléfono o correo.',
    },
  ], 
};
