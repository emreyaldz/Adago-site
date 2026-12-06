'use strict';

const header = document.querySelector('.site-header');
const measureHeader = () => document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
measureHeader();
if (typeof ResizeObserver === 'function') new ResizeObserver(measureHeader).observe(header);

const form = document.querySelector('#word-form');
const input = document.querySelector('#word');
const feedback = document.querySelector('#feedback');
const examples = document.querySelector('#examples');
const attempts = new Set(['limon', 'elma']);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const word = input.value.trim().normalize('NFC').toLocaleLowerCase('tr-TR');

  if (!/^\p{L}+$/u.test(word)) {
    feedback.textContent = 'Yalnızca harflerden oluşan tek bir kelime yaz.';
    input.focus();
    return;
  }

  if (attempts.has(word)) {
    feedback.textContent = 'Bu kelimeyi zaten denedin. Başka bir kelime yaz.';
    input.select();
    return;
  }

  attempts.add(word);
  const accepted = word.includes('m') && !word.includes('a');
  const result = accepted ? 'kabul' : 'ret';
  const example = document.createElement('span');
  example.className = `example ${accepted ? 'accepted' : 'rejected'}`;
  example.textContent = `${accepted ? '✓' : '×'} ${word} `;
  const label = document.createElement('span');
  label.className = 'sr-only';
  label.textContent = result;
  example.append(label);
  examples.append(example);
  examples.scrollTop = examples.scrollHeight;
  feedback.textContent = accepted ? `Ada “${word}” kelimesini kabul etti.` : `Ada “${word}” kelimesini geri çevirdi.`;
  input.value = '';
  input.focus();
});

const guessForm = document.querySelector('#guess-form');
const guess = document.querySelector('#guess');
const guessFeedback = document.querySelector('#guess-feedback');

guessForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const correct = guess.value === 'has-m-without-a';
  guessFeedback.dataset.result = correct ? 'correct' : 'incorrect';
  guessFeedback.textContent = correct
    ? 'Doğru tahmin! Sessiz Koy’un kuralını buldun.'
    : 'Bu tahmin tutmadı. Bir kelime daha dene veya başka bir kural seç.';
});

guess.addEventListener('change', () => {
  guessFeedback.textContent = '';
  delete guessFeedback.dataset.result;
});

const islandImage = document.querySelector('#island-image');
const islandCaption = document.querySelector('#island-caption');
const islandButtons = document.querySelectorAll('.island-picker button');

islandButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    islandImage.src = `assets/${button.dataset.image}`;
    islandImage.alt = button.dataset.description;
    islandCaption.textContent = button.textContent;
    islandButtons.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
  });
});
