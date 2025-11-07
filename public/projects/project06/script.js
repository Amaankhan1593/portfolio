// script.js - handles nav toggle, modal open/close, since badges, contact form UI
document.addEventListener('DOMContentLoaded', () => {
  // Nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');

  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // Modal
  const modal = document.getElementById('modal');
  const openBtns = [document.getElementById('open'), document.getElementById('open-cta')].filter(Boolean);
  const closeBtn = document.getElementById('close');
  let lastFocused = null;

  function openModal() {
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.classList.add('show-modal');
    modal.setAttribute('aria-hidden', 'false');

    // move focus to first input
    const first = modal.querySelector('input, textarea, button');
    (first || modal).focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show-modal');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  openBtns.forEach(b => b.addEventListener('click', openModal));
  closeBtn?.addEventListener('click', closeModal);

  // close by clicking outside modal
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // close on Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Compute "since" badges for skills
  const skills = document.querySelectorAll('.skill');
  const nowYear = new Date().getFullYear();
  skills.forEach(skill => {
    const start = parseInt(skill.getAttribute('data-start') || String(nowYear), 10);
    const years = Math.max(0, nowYear - start);
    const badge = skill.querySelector('.since-badge');
    if (badge) {
      badge.textContent = years > 0 ? `Since ${start} · ${years} yr${years > 1 ? 's' : ''}` : `Since ${start}`;
    }
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Contact form - client-side UX
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Basic validation is already handled by required attributes
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill all fields before submitting.';
        formStatus.style.color = 'crimson';
        return;
      }

      // Simulate send (replace with real API / Formspree / Netlify or backend)
      formStatus.textContent = 'Sending message...';
      formStatus.style.color = '#0f172a';

      setTimeout(() => {
        formStatus.textContent = 'Thanks — your message has been sent. I will reply soon.';
        formStatus.style.color = 'green';
        contactForm.reset();

        // optionally close modal after a delay
        setTimeout(() => {
          closeModal();
          formStatus.textContent = '';
        }, 1800);
      }, 900);
    });
  }
});
