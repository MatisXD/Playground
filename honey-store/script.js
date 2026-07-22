// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Toast helper
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// Add to cart buttons (demo only, no real cart yet)
document.querySelectorAll('.add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const name = card ? card.querySelector('h3').textContent : 'Item';
    showToast(`${name} added to cart`);
  });
});

// Newsletter form (demo only, no backend yet)
const signupForm = document.getElementById('signup-form');
signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  showToast('Thanks for signing up!');
  signupForm.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
