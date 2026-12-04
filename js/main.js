// Shared helpers, used by the other scripts
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let toastTimer;
function toast(message) {
  $('.toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('.toast').textContent = ''; }, 3500);
}

// Marks one button in a group as selected
function press(buttons, selected) {
  buttons.forEach(button => button.setAttribute('aria-pressed', button === selected));
}

$('#year').textContent = new Date().getFullYear();
