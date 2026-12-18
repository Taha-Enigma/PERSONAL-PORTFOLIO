// Mobile navigation
const menuToggle = document.querySelector('#menu-toggle');
const navbar = document.querySelector('#primary-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
});

document.querySelectorAll('.nav-link, .navbar a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.innerHTML = '<i class="bx bx-menu"></i>';
  });
});

// Reveal elements as they enter the viewport.
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

// Active navigation link and reading progress.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const progressBar = document.querySelector('.page-progress');

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;

  let current = 'home';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach((link) => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
  });
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// Contact form: opens the visitor's email app. Set your real address below first.
const CONTACT_EMAIL = 'your-email@example.com';
const contactForm = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  if (CONTACT_EMAIL === 'your-email@example.com') {
    feedback.textContent = 'Setup needed: open script.js and replace your-email@example.com with your real email address.';
    feedback.classList.add('form-error');
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get('name').toString().trim();
  const senderEmail = formData.get('email').toString().trim();
  const subject = formData.get('subject').toString().trim();
  const message = formData.get('message').toString().trim();
  const body = `Name: ${name}%0D%0AEmail: ${senderEmail}%0D%0A%0D%0A${encodeURIComponent(message)}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
  feedback.textContent = 'Your email app should open with the message prepared. Send it from your email app to complete delivery.';
  feedback.classList.remove('form-error');
});

document.querySelector('#year').textContent = new Date().getFullYear();
