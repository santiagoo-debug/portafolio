document.addEventListener('DOMContentLoaded', function () {

  var header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });


  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function toggleNav() {
    var isOpen = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleNav);

  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) toggleNav();
    });
  });


  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerHeight = header.offsetHeight;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });


  var revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.getAttribute('data-reveal-delay') || 0;
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, parseInt(delay, 10));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }


  var counters = document.querySelectorAll('[data-counter]');

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var duration = 1400;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 2);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute('data-target');
    });
  }


  var accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(function (item) {
    var trigger = item.querySelector('.accordion__trigger');
    var panel = item.querySelector('.accordion__panel');

    function openPanel() {
      trigger.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
    function closePanel() {
      trigger.setAttribute('aria-expanded', 'false');
      panel.style.maxHeight = null;
    }

    if (trigger.getAttribute('aria-expanded') === 'true') {
      openPanel();
    }

    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';

      accordionItems.forEach(function (otherItem) {
        var otherTrigger = otherItem.querySelector('.accordion__trigger');
        var otherPanel = otherItem.querySelector('.accordion__panel');
        otherTrigger.setAttribute('aria-expanded', 'false');
        otherPanel.style.maxHeight = null;
      });

      if (!isOpen) openPanel();
    });
  });

  window.addEventListener('resize', function () {
    var openTrigger = document.querySelector('.accordion__trigger[aria-expanded="true"]');
    if (openTrigger) {
      var openPanelEl = openTrigger.parentElement.querySelector('.accordion__panel');
      openPanelEl.style.maxHeight = openPanelEl.scrollHeight + 'px';
    }
  });


  var form = document.getElementById('contactForm');
  var formNote = document.getElementById('formNote');

  var validators = {
    name: function (value) { return value.trim().length >= 2; },
    phone: function (value) { return /^[0-9+\s()-]{7,}$/.test(value.trim()); },
    email: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()); },
    message: function (value) { return value.trim().length >= 10; }
  };

  var errorMessages = {
    name: 'Ingresa tu nombre completo.',
    phone: 'Ingresa un número de teléfono válido.',
    email: 'Ingresa un correo electrónico válido.',
    message: 'Cuéntanos un poco más (mínimo 10 caracteres).'
  };

  function setFieldError(field, message) {
    var group = field.closest('.form-group');
    var errorEl = form.querySelector('[data-error-for="' + field.name + '"]');
    group.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var isValid = true;

    Object.keys(validators).forEach(function (fieldName) {
      var field = form.elements[fieldName];
      var valid = validators[fieldName](field.value);
      setFieldError(field, valid ? '' : errorMessages[fieldName]);
      if (!valid) isValid = false;
    });

    if (!isValid) {
      formNote.textContent = 'Revisa los campos marcados antes de continuar.';
      return;
    }

    formNote.textContent = 'Gracias por escribirnos. Te contactaremos muy pronto.';
    form.reset();

    setTimeout(function () { formNote.textContent = ''; }, 6000);
  });

  Object.keys(validators).forEach(function (fieldName) {
    var field = form.elements[fieldName];
    if (!field) return;
    field.addEventListener('input', function () {
      if (validators[fieldName](field.value)) setFieldError(field, '');
    });
  });


  var backToTop = document.getElementById('backToTop');

  function toggleBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 480);
  }
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});