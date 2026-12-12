(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const navLinks = nav ? nav.querySelectorAll('a') : [];

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !isOpen);
    });
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const projects = {
    flowpilot: {
      kicker: 'CONCEPT STUDY / AI PRODUCT',
      title: 'FlowPilot',
      description: 'A concept for a calmer automation workspace. The idea explores how triggers, AI-assisted processing, and outcomes could be presented in a simple, understandable flow. This is a self-initiated design study, not a deployed product or client engagement.'
    },
    forma: {
      kicker: 'CONCEPT STUDY / BRAND & WEB',
      title: 'Forma Objects',
      description: 'An editorial storefront concept for a considered home and lifestyle brand. It explores a restrained visual identity, product storytelling, and a focused shopping experience. This is a self-initiated concept, not a commissioned client project.'
    },
    northstar: {
      kicker: 'CONCEPT STUDY / SAAS WEBSITE',
      title: 'Northstar',
      description: 'A landing-page concept for a planning product. The visual direction uses a clear message, a distinctive orbit motif, and a simple product narrative to make a new idea easier to understand. This is a self-initiated concept, not a real SaaS launch.'
    }
  };

  const dialog = document.getElementById('project-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogKicker = document.getElementById('dialog-kicker');
  const dialogDescription = document.getElementById('dialog-description');
  const dialogClose = document.querySelector('.dialog-close');

  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', () => {
      const project = projects[card.dataset.project];
      if (!project || !dialog || typeof dialog.showModal !== 'function') return;
      dialogKicker.textContent = project.kicker;
      dialogTitle.textContent = project.title;
      dialogDescription.textContent = project.description;
      dialog.showModal();
    });
  });

  if (dialog && dialogClose) {
    dialogClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelector('.dialog-cta')?.addEventListener('click', () => dialog.close());
  }

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      status.classList.remove('is-error', 'is-success');

      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = 'Please complete the required fields with a valid email address.';
        status.classList.add('is-error');
        return;
      }

      const config = window.WIBEO_CONFIG || {};
      const recipient = typeof config.contactEmail === 'string' ? config.contactEmail.trim() : '';
      if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
        status.textContent = 'The form is ready, but Wibeo’s destination email is not configured yet. Add your real email in config.js before publishing.';
        status.classList.add('is-error');
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const type = String(data.get('projectType') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = `Wibeo project enquiry — ${type}`;
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${type}`,
        '',
        'Project details:',
        message
      ].join('\n');
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Opening your email app with the enquiry details. Please send the message there to complete the enquiry.';
      status.classList.add('is-success');
      window.location.href = mailto;
    });
  }

  // A restrained pointer tilt gives the hero interface a little depth on fine pointers.
  const heroArt = document.querySelector('.hero-art');
  const mainWindow = document.querySelector('.main-window');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (heroArt && mainWindow && finePointer.matches && !reduceMotion.matches) {
    heroArt.addEventListener('pointermove', (event) => {
      const bounds = heroArt.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      mainWindow.style.transform = `rotateY(${-10 + x * 6}deg) rotateX(${4 - y * 5}deg) rotateZ(${-3 + x * 1.8}deg) translateY(${y * -5}px)`;
    });
    heroArt.addEventListener('pointerleave', () => {
      mainWindow.style.transform = '';
    });
  }
})();
