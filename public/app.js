const form = document.querySelector('#contact-form');
const button = document.querySelector('#submit-button');
const statusEl = document.querySelector('#form-status');
const messageInput = document.querySelector('#message');
const countEl = document.querySelector('#message-count');

messageInput.addEventListener('input', () => {
  countEl.textContent = String(messageInput.value.length);
});

function setError(field, message) {
  const input = form.elements[field];
  const error = document.querySelector(`#${field}-error`);

  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  error.textContent = message || '';
}

function validate(values) {
  let valid = true;

  const checks = {
    name: !values.name.trim()
      ? 'Veuillez saisir votre nom.'
      : values.name.trim().length > 100
        ? 'Le nom ne peut pas dépasser 100 caractères.'
        : '',

    email: !values.email.trim()
      ? 'Veuillez saisir votre adresse e-mail.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
        ? 'Veuillez saisir une adresse e-mail valide.'
        : '',

    subject: !values.subject.trim()
      ? 'Veuillez saisir un sujet.'
      : values.subject.trim().length > 150
        ? 'Le sujet ne peut pas dépasser 150 caractères.'
        : '',

    message: values.message.trim().length < 10
      ? 'Le message doit contenir au moins 10 caractères.'
      : values.message.length > 1000
        ? 'Le message ne peut pas dépasser 1000 caractères.'
        : ''
  };

  for (const [field, error] of Object.entries(checks)) {
    setError(field, error);

    if (error) {
      valid = false;
    }
  }

  return valid;
}
// Message d'alert 
const popup = Swal.mixin({
  background: '#103642',
  color: '#eef5f6',
  confirmButtonColor: '#f2af2d',
  customClass: { confirmButton: 'swal-btn' },
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const values = Object.fromEntries(new FormData(form).entries());

  if (!validate(values)) {
    statusEl.textContent =
      'Vérifiez les champs indiqués avant l’envoi.';
    statusEl.dataset.type = 'error';

    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  
  button.disabled = true;
  button.querySelector('span').textContent ='Envoi en cours ...';

  popup.fire({
    title: 'Envoi en cours ...',
    allowOutsideClick: false,
    showConfirmButton: false,
    didOpen: () => Swal.showLoading(),
  });
 
  try{
    const response = await fetch('/api/contact',{
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body:  JSON.stringify(values)
    });

    const data = await response.json().catch(() =>({}));
    
    if(!response.ok){
      const error = new Error(data.error || `Impossible d'envoyer le message. Réssayez plus tard.`);
      error.status = response.status;
      error.field  = data.errors || {};
      throw error;
    }

     form.reset();
    countEl.textContent = '0';

    for (const field of ['name', 'email', 'subject', 'message']) {
      setError(field, '');
    }

    popup.fire({
      icon: 'success',
      title: 'Message envoyé',
      text: 'Merci, je vous répondrai dès que possible.',
      confirmButtonText: 'Fermer',
    });
  } catch (error) {
    // Erreurs de validation renvoyées par l'API : affichées sous chaque champ
    for (const [field, message] of Object.entries(error.fields || {})) {
      setError(field, message);
    }

    const isValidation = error.status === 422;
    const isNetwork = error instanceof TypeError;

    popup.fire({
      icon: isValidation ? 'warning' : 'error',
      title: isValidation ? 'Vérifiez le formulaire' : 'Envoi impossible',
      text: isNetwork
        ? 'Connexion impossible. Vérifiez votre réseau.'
        : error.status === 429
          ? 'Trop d’envois. Patientez une minute.'
          : error.message || 'Une erreur est survenue. Veuillez réessayer.',
      confirmButtonText: 'Réessayer',
    });
  } finally {
    button.disabled = false;
    button.querySelector('span').textContent = 'Envoyer le message';
  }

});