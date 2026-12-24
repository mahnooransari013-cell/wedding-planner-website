const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
});

const form = document.getElementById('form');
const statusText = document.getElementById('status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = id => document.getElementById(id).value.trim();

  if (!value('fullName') || !value('email') || !value('date') || !value('message')) {
    statusText.textContent = 'Please fill in all fields.';
  } else if (!/^\S+@\S+\.\S+$/.test(value('email'))) {
    statusText.textContent = 'Please enter a valid email address.';
  } else {
    statusText.textContent = 'Thank you! Your details look good (demo form, nothing is sent).';
    form.reset();
  }
});