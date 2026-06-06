const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const backToTop = document.getElementById('backToTop');
const header = document.querySelector('.site-header');

navToggle?.addEventListener('click', () => {
  nav.classList.toggle('nav-open');
});

window.addEventListener('scroll', () => {
  const showButton = window.scrollY > 450;
  backToTop.classList.toggle('show', showButton);
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const links = document.querySelectorAll('a[href^="#"]');
links.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      event.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

const observerOptions = {
  threshold: 0.15,
};

const revealItems = document.querySelectorAll('.section, .menu-card, .feature-card, .review-card, .gallery-item, .contact-details div, .cta-card');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealItems.forEach((item) => revealObserver.observe(item));
