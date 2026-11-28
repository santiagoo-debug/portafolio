/* =========================================================================
   EDUCATION ONE — Logica de interfaz
   Vanilla JavaScript, sin dependencias externas.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------------------
     1. HEADER — cambia de estilo al hacer scroll
     ----------------------------------------------------------------------- */
  const header = document.querySelector('[data-header]');
  const onScrollHeader = () => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* -----------------------------------------------------------------------
     2. MENU RESPONSIVE
     ----------------------------------------------------------------------- */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* -----------------------------------------------------------------------
     3. SCROLL REVEAL — IntersectionObserver
     ----------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));

  /* -----------------------------------------------------------------------
     4. RECORRIDO VISUAL (metodologia) — dibuja el trazo y revela paradas
     ----------------------------------------------------------------------- */
  const journeyPath = document.querySelector('[data-journey-path]');
  const journeyStops = document.querySelectorAll('[data-journey-stop]');

  const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        journeyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (journeyPath) journeyObserver.observe(journeyPath);
  journeyStops.forEach((stop) => journeyObserver.observe(stop));

  /* -----------------------------------------------------------------------
     5. CONTADORES ANIMADOS
     ----------------------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-counter]');

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.counter);
    const decimals = el.dataset.counterDecimals ? parseInt(el.dataset.counterDecimals, 10) : 0;
    const duration = 1800;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('es-CO');
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => counterObserver.observe(counter));

  /* -----------------------------------------------------------------------
     6. FILTRO DE CURSOS (tarjetas tipo marketplace)
     ----------------------------------------------------------------------- */
  const filterChips = document.querySelectorAll('[data-filter]');
  const courseCards = document.querySelectorAll('[data-course-category]');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const filter = chip.dataset.filter;

      courseCards.forEach((card) => {
        const matches = filter === 'todos' || card.dataset.courseCategory === filter;
        card.style.display = matches ? '' : 'none';
      });
    });
  });

  /* -----------------------------------------------------------------------
     7. CARRUSEL DE TESTIMONIOS
     ----------------------------------------------------------------------- */
  const track = document.querySelector('[data-carousel-track]');
  const slides = document.querySelectorAll('[data-carousel-slide]');
  const prevBtn = document.querySelector('[data-carousel-prev]');
  const nextBtn = document.querySelector('[data-carousel-next]');
  const dotsWrap = document.querySelector('[data-carousel-dots]');

  if (track && slides.length) {
    let current = 0;
    let autoplayId = null;

    // Genera los puntos de navegacion dinamicamente
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      dot.setAttribute('aria-label', `Ir al testimonio ${index + 1}`);
      if (index === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => goToSlide(index));
      dotsWrap.appendChild(dot);
    });

    const dots = dotsWrap.querySelectorAll('.carousel-dot');

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayId = setInterval(() => goToSlide(current + 1), 6000);
    }
    function stopAutoplay() {
      if (autoplayId) clearInterval(autoplayId);
    }

    prevBtn?.addEventListener('click', () => { goToSlide(current - 1); startAutoplay(); });
    nextBtn?.addEventListener('click', () => { goToSlide(current + 1); startAutoplay(); });

    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  /* -----------------------------------------------------------------------
     8. LAZY LOADING DE IMAGENES (data-src)
     ----------------------------------------------------------------------- */
  const lazyImages = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          lazyObserver.unobserve(img);
        }
      });
    }, { rootMargin: '150px 0px' });

    lazyImages.forEach((img) => lazyObserver.observe(img));
  } else {
    lazyImages.forEach((img) => { img.src = img.dataset.src; });
  }

  /* -----------------------------------------------------------------------
     9. BOTON VOLVER ARRIBA
     ----------------------------------------------------------------------- */
  const backToTop = document.querySelector('[data-back-to-top]');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------------------------------
     10. AÑO DINAMICO EN EL FOOTER
     ----------------------------------------------------------------------- */
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});