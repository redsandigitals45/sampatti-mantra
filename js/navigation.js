// Main menu and dropdown
const menuButton = $('.menu');
const menuLinks = $('#links');

function toggleMenu(open) {
  menuLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Close' : 'Menu';
}

function closeDropdowns() {
  $$('.drop.open').forEach(dropdown => {
    dropdown.classList.remove('open');
    dropdown.querySelector('button').setAttribute('aria-expanded', false);
  });
}

menuButton.onclick = () => toggleMenu(!menuLinks.classList.contains('open'));

$$('.drop button').forEach(button => {
  button.onclick = () => button.setAttribute('aria-expanded', button.parentElement.classList.toggle('open'));
});

$$('#links a').forEach(link => {
  link.onclick = () => { toggleMenu(false); closeDropdowns(); };
});

document.addEventListener('click', event => {
  if (!event.target.closest('.drop')) closeDropdowns();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeDropdowns(); toggleMenu(false); }
});
