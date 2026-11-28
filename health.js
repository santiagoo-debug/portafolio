document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initSmoothScroll();
  initScrollReveal();
  initCounters();
  initAccordion();
  initTestimonials();
  initAppointmentForm();
  initBackToTop();
  initYear();
});

function initHeaderScroll(){
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileNav(){
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSmoothScroll(){
  const headerEl = document.getElementById('header');

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = (headerEl ? headerEl.offsetHeight : 0) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

function initScrollReveal(){
  const items = document.querySelectorAll('.reveal, .divider, .stats');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const delay = el.dataset.revealDelay;
      if (delay) el.style.transitionDelay = `${delay}ms`;

      el.classList.add('is-visible');
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => observer.observe(el));
}

function initCounters(){
  const counters = document.querySelectorAll('.stats__number');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = value.toLocaleString('es-CO') + suffix;

      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
}

function initAccordion(){
  const accordion = document.getElementById('accordion');
  if (!accordion) return;

  const items = accordion.querySelectorAll('.accordion__item');

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    const panel = item.querySelector('.accordion__panel');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion__panel').style.maxHeight = null;
      });

      if (!isOpen){
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}

function initTestimonials(){
  const track = document.getElementById('testimonialsTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  if (!track || !dotsWrap) return;

  const slides = track.querySelectorAll('.testimonial');
  let current = 0;
  let autoplayId = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonials__dot';
    dot.setAttribute('aria-label', `Ir al testimonio ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('.testimonials__dot');

  function render(){
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
  }

  function goTo(index){
    current = (index + slides.length) % slides.length;
    render();
  }

  function next(){ goTo(current + 1); }
  function prev(){ goTo(current - 1); }

  function restartAutoplay(){
    if (autoplayId) clearInterval(autoplayId);
    autoplayId = setInterval(next, 6000);
  }

  prevBtn?.addEventListener('click', () => { prev(); restartAutoplay(); });
  nextBtn?.addEventListener('click', () => { next(); restartAutoplay(); });

  render();
  restartAutoplay();
}

function initAppointmentForm(){
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  const validators = {
    nombre: (v) => v.trim().length >= 3 || 'Ingresa tu nombre completo.',
    telefono: (v) => /^[0-9+()\s-]{7,20}$/.test(v.trim()) || 'Ingresa un teléfono válido.',
    correo: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Ingresa un correo válido.',
    especialidad: (v) => v.trim().length > 0 || 'Selecciona una especialidad.',
    fecha: (v) => v.trim().length > 0 || 'Selecciona una fecha.',
  };

  function validateField(field){
    const name = field.name;
    const wrapper = field.closest('.form__field');
    if (!wrapper || !validators[name]) return true;

    const result = validators[name](field.value);
    const errorEl = wrapper.querySelector('.form__error');

    if (result === true){
      wrapper.classList.remove('is-invalid');
      if (errorEl) errorEl.textContent = '';
      return true;
    }

    wrapper.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = result;
    return false;
  }

  form.querySelectorAll('input, select').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = form.querySelectorAll('input[name], select[name]');
    let isValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    const consent = form.querySelector('[name="consentimiento"]');
    if (consent && !consent.checked){
      isValid = false;
      showToast('Debes autorizar el tratamiento de tus datos para continuar.', true);
    }

    if (!isValid){
      if (consent && consent.checked){
        showToast('Revisa los campos marcados antes de continuar.', true);
      }
      return;
    }

    showToast('¡Solicitud enviada! Te contactaremos pronto para confirmar tu cita.');
    form.reset();
  });
}

function showToast(message, isError = false){
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.toggle('is-error', isError);
  toast.classList.add('is-visible');

  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4200);
}

function initBackToTop(){
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('is-visible', window.scrollY > 480);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initYear(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}