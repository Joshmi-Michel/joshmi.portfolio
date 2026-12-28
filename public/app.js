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
      error.fields  = data.errors || {};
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


/* =====================================================
   2. DEEPL MULTILINGUAL TRANSLATION
   Joshimi.Portfolio
===================================================== */
(() => {
  const API_URL = '/.netlify/functions/translate';

  const languageSelect = document.getElementById('languageSelect');
  const translateBtn = document.getElementById('translateBtn');
  const languageMenu = document.getElementById('languageMenu');
  const statusElement = document.getElementById('translation-status');

  if (!languageSelect || !translateBtn || !languageMenu) {
    console.error('Éléments de traduction introuvables.');
    return;
  }

  const LANGUAGES = {
    FR: 'fr',
    'EN-US': 'en',
    DE: 'de',
    PL: 'pl'
  };
   
  const NO_TRANSLATE = '[data-no-translate], [translate=no], notranslate';
  const originalTexts = [];
  const translationCache = new Map();
  let isTranslating = false;

  // OUVRIR / FERMER LE MENU
  translateBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    languageMenu.classList.toggle('active');
  });

  // FERMER LE MENU EN CLIQUANT AILLEURS
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.translate-container')) {
      languageMenu.classList.remove('active');
    }
  });

  // COLLECTER LES TEXTES ORIGINAUX
  function collectOriginalTexts() {
    originalTexts.length = 0;

    const excludedTags = [
      'SCRIPT', 'STYLE', 'NOSCRIPT',
      'SVG', 'CODE', 'PRE', 'TEXTAREA'
    ];

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;

          if (!parent) return NodeFilter.FILTER_REJECT;

          if (
            excludedTags.includes(parent.tagName) ||
            parent.closest('[data-no-translate]')
          ) {
            return NodeFilter.FILTER_REJECT;
          }

          if (!node.textContent.trim()) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let node;

    while ((node = walker.nextNode())) {
      const original = node.textContent;

      originalTexts.push({
        type: 'text',
        node,
        original,
        leading: original.match(/^\s*/)[0],
        trailing: original.match(/\s*$/)[0]
      });
    }

    // ATTRIBUTS HTML
    const attributes = [
      'placeholder',
      'title',
      'aria-label',
      'alt'
    ];

    document.querySelectorAll('*').forEach(element => {
      if (
        excludedTags.includes(element.tagName) ||
        element.closest(NO_TRANSLATE)
      ) {
        return;
      }

      attributes.forEach(attribute => {
        const value = element.getAttribute(attribute);

        if (value && value.trim()) {
          originalTexts.push({
            type: 'attribute',
            element,
            attribute,
            original: value
          });
        }
      });
    });
  }

  // RESTAURER LES TEXTES FRANÇAIS
  function restoreOriginalTexts() {
    originalTexts.forEach(item => {
      if (item.type === 'text') {
        item.node.textContent = item.original;
      } else {
        item.element.setAttribute(item.attribute, item.original);
      }
    });

    document.documentElement.lang = 'fr';
  }

  // DÉCOUPER EN LOTS
  function createChunks(items, size = 50) {
    const chunks = [];

    for (let i = 0; i < items.length; i += size) {
      chunks.push(items.slice(i, i + size));
    }

    return chunks;
  }

  // COMMUNIQUER AVEC L'API DEEPL
  async function translateBatch(texts, targetLang) {
    const cacheKey = JSON.stringify([targetLang, texts]);

    if (translationCache.has(cacheKey)) {
      return translationCache.get(cacheKey);
    }
    try{
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          texts,
          targetLang
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        console.error('Erreur API DeepL:', {
          status: response.status,
          response: data,
          targetLang,
          numberOfTexts: texts.length
        });

        throw new Error(data.details || data.error || `Erreur HTTP ${response.status}`);
      }

      if ( !Array.isArray(data.translations) ||
        data.translations.length !== texts.length
      ) {
        throw new Error('Nombre traduction incorrect.');
      }

      translationCache.set(cacheKey, data.translations);

      return data.translations;
    }catch(error){
      console.error('Erreur translationBatch :', error)
      throw error;
    }
  }

  // APPLIQUER LES TRADUCTIONS
  function applyTranslations(items, translations) {
    items.forEach((item, index) => {
      const translated = translations[index];

      if (typeof translated !== 'string') return;

      if (item.type === 'text') {
        item.node.textContent =
          item.leading + translated + item.trailing;
      } else {
        item.element.setAttribute(item.attribute, translated);
      }
    });
  }

  // AFFICHER LE STATUT
  function updateStatus(message) {
    if (statusElement) {
      statusElement.textContent = message;
    }
  }

  /*=================================
           TRADUCTION PRINCIPALE 
  ===================================*/
  async function changeLanguage(targetLang) {
    if (isTranslating) return;

    if (!Object.hasOwn(LANGUAGES, targetLang)) return;

    isTranslating = true;
    languageSelect.disabled = true;

    try {
      restoreOriginalTexts();

      // FRANÇAIS : RESTAURATION UNIQUEMENT
      if (targetLang === 'FR') {
        updateStatus('');
        return;
      }
      updateStatus('Traduction en cours ...');
      const chunks = createChunks(originalTexts, 40);
      let completed = 0;

      for (const chunk of chunks) {
        const texts = chunk.map(item =>
          item.type === 'text'
            ? item.original.trim()
            : item.original
        );
        const translations = await translateBatch(
          texts,
          targetLang
        );
        applyTranslations(chunk, translations);
        completed++;
        updateStatus(
          `Traduction ${Math.round(
            completed / chunks.length * 100
          )}%`
        );
      }

      document.documentElement.lang = LANGUAGES[targetLang];
      updateStatus('✓ Traduction terminée');

    } catch (error) {
      console.error('DeepL Error:', error);

      restoreOriginalTexts();

      languageSelect.value = 'FR';

      updateStatus('Erreur de traduction');

      popup.fire({
        icon: 'error',
        title: 'Traduction impossible',
        text: error.message || 'Vérifiez votre connexion et réessayez.',
        confirmButtonText: 'Fermer'
      });

    } finally {
      languageSelect.disabled = false;
      isTranslating = false;
    }
    /*==============================================
       TRADUCTION PLACEHOLDER [INPUT] / [TEXTAREA]
     ==============================================*/
    document.addEventListener("DOMContentLoaded", function(){
        function protectNames(){
          const elements = document.querySelectorAll("notranslate");

          elements.forEach(element => {
            element.setAttribute("translate", "no");
            element.classList.add("notranslate");
          });
        }
        protectNames();
        //surveiller les modificarion du contennu de la page
        const observer = new MutationObserver(protectNames);
        observer.observe(document.body,{
           childList: true,
           subtree: true
        });
    });

  // recuperer les placeholder
    const placeholderElements = document.querySelectorAll('input[placeholder], textarea[placeholder]');

    //Recuperer les textes originaux
    const placeholderTexts = Array.from(placeholderElements).map(element => {
      if (!element.dataset.originalPlaceholder) {
          element.dataset.originalPlaceholder =
              element.getAttribute("placeholder");
      }
      return element.dataset.originalPlaceholder;
    });
    
    //traduire placeholder evec Deepl
      if(placeholderTexts.length > 0){
        const placeholderTranslations = await translateBatch(placeholderTexts, targetLang);
        //Appliquer Traductions
        placeholderElements.forEach((element, index) => {
          const translatedText = placeholderTranslations[index];
          if(typeof translatedText === "string" && translatedText.trim()){
            element.placeholder = translatedText;
          }
        });
      }
  }

  // CLIC SUR LES LANGUES DU MENU
  languageMenu.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', (event) => { event.stopPropagation();
      const selectedLanguage = button.dataset.language;
      languageSelect.value = selectedLanguage;
      languageMenu.classList.remove('active');
      changeLanguage(selectedLanguage);
    });
  });
  // INITIALISATION
  collectOriginalTexts();

  languageSelect.value = 'FR';

  document.documentElement.lang = 'fr';

  // CHANGEMENT DE LANGUE
  languageSelect.addEventListener('change', event => {
    changeLanguage(event.target.value);
  });

  console.log('DeepL Multilingual Translation initialized.');
})();
