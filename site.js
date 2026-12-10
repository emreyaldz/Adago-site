'use strict';

const root = document.documentElement;
const { translate, updateText } = adagoLanguage;
const header = document.querySelector('.site-header');
const navigation = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const mobile = matchMedia('(width < 760px)');
const measureHeader = () => root.style.setProperty('--header-height', header.offsetHeight + 'px');
measureHeader();
if (typeof ResizeObserver === 'function') new ResizeObserver(measureHeader).observe(header);

const menuIsOpen = () => menuToggle.getAttribute('aria-expanded') === 'true';
const closeMenu = (restoreFocus = false) => {
  menuToggle.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menuToggle.focus();
};
const syncMenu = () => {
  const activeElement = document.activeElement;
  menuToggle.hidden = !mobile.matches;
  closeMenu(mobile.matches && navigation.contains(activeElement));
  if (!mobile.matches && activeElement === menuToggle) navigation.querySelector('a').focus();
  measureHeader();
};
syncMenu();
mobile.addEventListener('change', syncMenu);

menuToggle.addEventListener('click', () => {
  if (menuIsOpen()) {
    closeMenu();
  } else {
    menuToggle.setAttribute('aria-expanded', 'true');
    navigation.querySelector('a').focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menuIsOpen()) return;
  event.preventDefault();
  closeMenu(true);
});
header.addEventListener('focusout', (event) => {
  if (menuIsOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener('click', (event) => {
  if (menuIsOpen() && !header.contains(event.target)) {
    closeMenu(navigation.contains(document.activeElement));
  }
});
header.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !menuIsOpen() || event.button !== 0
      || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  closeMenu(navigation.contains(document.activeElement));
  const url = new URL(link.href);
  if (url.hash && url.origin === location.origin
      && (url.pathname === location.pathname || url.pathname === location.pathname + 'index.html')) {
    document.getElementById(url.hash.slice(1))?.focus({ preventScroll: true });
  }
});

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('span');
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'adago-theme';
let preferredTheme;
try { preferredTheme = localStorage.getItem(themeKey); } catch {}

const applyTheme = (theme) => {
  const dark = theme === 'dark';
  root.dataset.theme = theme;
  themeColor.content = dark ? '#102823' : '#faf5e8';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeIcon.textContent = dark ? '☀' : '☾';
};
applyTheme(root.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => {
  preferredTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(preferredTheme);
  try { localStorage.setItem(themeKey, preferredTheme); } catch {}
});
systemTheme.addEventListener('change', (event) => {
  if (preferredTheme !== 'light' && preferredTheme !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});
document.querySelector('.header-controls').hidden = false;
measureHeader();

const setMessage = (element, key, word = '') => {
  element.dataset.i18n = key;
  element.dataset.word = word;
  updateText(element);
};

const wordForm = document.querySelector('#word-form');
if (wordForm) {
  const input = document.querySelector('#word');
  const feedback = document.querySelector('#feedback');
  const examples = document.querySelector('#examples');
  const attempts = new Set();
  wordForm.noValidate = true;

  wordForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const word = input.value.trim().normalize('NFC').toLocaleLowerCase(root.lang);

    if (!/^\p{L}+$/u.test(word)) {
      setMessage(feedback, 'invalidWord');
      input.focus();
      return;
    }

    if (attempts.has(word) || word === translate('wordAcceptedSample') || word === translate('wordRejectedSample')) {
      setMessage(feedback, 'repeatedWord');
      input.select();
      return;
    }

    attempts.add(word);
    const accepted = word.includes('m') && !word.includes('a');
    const example = document.createElement('span');
    example.className = 'example ' + (accepted ? 'accepted' : 'rejected');
    example.textContent = (accepted ? '✓ ' : '× ') + word + ' ';
    const label = document.createElement('span');
    label.className = 'sr-only';
    setMessage(label, accepted ? 'accepted' : 'rejected');
    example.append(label);
    examples.append(example);
    examples.scrollTop = examples.scrollHeight;
    setMessage(feedback, accepted ? 'wordAccepted' : 'wordRejected', word);
    input.value = '';
    input.focus();
  });

  const guessForm = document.querySelector('#guess-form');
  const guess = document.querySelector('#guess');
  const guessFeedback = document.querySelector('#guess-feedback');
  guessForm.noValidate = true;

  guessForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!guess.value) {
      delete guessFeedback.dataset.result;
      setMessage(guessFeedback, 'chooseRule');
      guess.focus();
      return;
    }
    const correct = guess.value === 'has-m-without-a';
    guessFeedback.dataset.result = correct ? 'correct' : 'incorrect';
    setMessage(guessFeedback, correct ? 'correctGuess' : 'incorrectGuess');
  });

  guess.addEventListener('change', () => {
    guessFeedback.textContent = '';
    delete guessFeedback.dataset.i18n;
    delete guessFeedback.dataset.result;
  });
}

const islandImage = document.querySelector('#island-image');
const islandCaption = document.querySelector('#island-caption');
const islandButtons = document.querySelectorAll('.island-picker button');

islandButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    islandImage.src = 'assets/' + button.dataset.image;
    islandImage.dataset.i18nAlt = button.dataset.islandAlt;
    islandImage.alt = translate(button.dataset.islandAlt);
    setMessage(islandCaption, button.dataset.i18n);
    islandButtons.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
  });
});

document.querySelectorAll('.support-form').forEach((form) => {
  const language = form.closest('[data-lang]').lang;
  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  const consent = form.elements.namedItem('consent');
  const submit = form.querySelector('[type="submit"]');

  const fields = [
    [email, () => {
      if (email.validity.valueMissing) return 'missingEmail';
      return email.validity.typeMismatch ? 'invalidEmail' : '';
    }],
    [message, () => message.value.trim() ? '' : 'missingMessage'],
    [consent, () => consent.checked ? '' : 'missingConsent']
  ];
  const showError = (field, key) => {
    const output = document.getElementById(field.name + '-error-' + language);
    output.textContent = key ? translate(key, language) : '';
    if (key) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };

  fields.forEach(([field, getError]) => {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) showError(field, getError());
    });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid;
    fields.forEach(([field, getError]) => {
      const error = getError();
      showError(field, error);
      if (error && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const body = [];
    if (name.value.trim()) body.push(translate('name', language) + ': ' + name.value.trim());
    body.push(translate('email', language) + ': ' + email.value.trim(), '', translate('message', language) + ':', message.value.trim());
    location.href = 'mailto:adago.support@gmail.com?subject=' + encodeURIComponent('ADAGO destek')
      + '&body=' + encodeURIComponent(body.join('\r\n'));
  });
  submit.disabled = false;
});
