/* =========================================================================
   TRANSPORT GO — LÓGICA DE LA LANDING PAGE
   Todo el código está organizado por funcionalidad y comentado para que
   pueda reutilizarse en cualquier proyecto del sector transporte/logística.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initHeaderScroll();
  initMobileMenu();
  initRouteProgress();
  initScrollReveal();
  initTimelineProgress();
  initCounters();
  initTilt3D();
  initTestimonialSlider();
  initParallax();
  initBackToTop();
  initLazyLoad();
});

/* -------------------------------------------------------------------------
   Año dinámico en el footer
   ------------------------------------------------------------------------- */
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* -------------------------------------------------------------------------
   Header: cambia de estilo al hacer scroll y cierra el menú móvil
   ------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const toggleHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  toggleHeaderState();
  window.addEventListener("scroll", toggleHeaderState, { passive: true });
}

/* -------------------------------------------------------------------------
   Menú responsive (hamburguesa)
   ------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cierra el menú al elegir una opción (mejora la navegación en móvil)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cierra el menú si se agranda la ventana a escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) closeMenu();
  });
}

/* -------------------------------------------------------------------------
   Barra de progreso de ruta (elemento distintivo fijo en la parte superior)
   Simula el avance de un envío a medida que el usuario recorre la página.
   ------------------------------------------------------------------------- */
function initRouteProgress() {
  const fill = document.getElementById("routeFill");
  const marker = document.getElementById("routeMarker");
  if (!fill || !marker) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    fill.style.width = `${progress}%`;
    marker.style.left = `${progress}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

/* -------------------------------------------------------------------------
   Animaciones de entrada al hacer scroll (IntersectionObserver)
   Aplica a cualquier elemento con el atributo data-reveal.
   ------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const delay = el.dataset.revealDelay || 0;

        setTimeout(() => el.classList.add("is-visible"), Number(delay));
        observer.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------
   Línea de tiempo horizontal: dibuja el progreso y activa cada parada
   ------------------------------------------------------------------------- */
function initTimelineProgress() {
  const stops = document.querySelectorAll("[data-stop]");
  const progressLine = document.getElementById("timelineProgress");
  if (!stops.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;

        const stopIndex = Array.from(stops).indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add("is-visible");

          if (progressLine) {
            const percent = ((stopIndex + 1) / stops.length) * 1000;
            progressLine.setAttribute("x2", String(percent));
          }
        }, stopIndex * 120);

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  stops.forEach((stop) => observer.observe(stop));
}

/* -------------------------------------------------------------------------
   Contadores animados para la sección de estadísticas
   ------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll(".stat__number");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutCubic para una desaceleración natural, como un vehículo frenando
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      el.textContent = `${value}${suffix}`;

      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* -------------------------------------------------------------------------
   Efecto hover 3D en las tarjetas de flota
   Inclina la tarjeta según la posición del cursor para dar sensación
   de profundidad y dinamismo tecnológico.
   ------------------------------------------------------------------------- */
function initTilt3D() {
  const cards = document.querySelectorAll("[data-tilt]");
  if (!cards.length) return;

  const MAX_TILT = 10;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      const rotateX = (-y * MAX_TILT).toFixed(2);
      const rotateY = (x * MAX_TILT).toFixed(2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

/* -------------------------------------------------------------------------
   Carrusel de testimonios (sin librerías externas)
   ------------------------------------------------------------------------- */
function initTestimonialSlider() {
  const track = document.getElementById("testiTrack");
  const dotsWrap = document.getElementById("testiDots");
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  let current = 0;
  let autoplayId = null;

  // Genera los puntos de navegación dinámicamente
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Ver testimonio ${index + 1}`);
    if (index === 0) dot.classList.add("is-active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function goToSlide(index) {
    current = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
  }

  function nextSlide() {
    goToSlide((current + 1) % slides.length);
  }

  function startAutoplay() {
    autoplayId = setInterval(nextSlide, 6000);
  }

  function stopAutoplay() {
    clearInterval(autoplayId);
  }

  track.addEventListener("mouseenter", stopAutoplay);
  track.addEventListener("mouseleave", startAutoplay);

  startAutoplay();
}

/* -------------------------------------------------------------------------
   Efecto parallax ligero en los elementos decorativos del hero
   ------------------------------------------------------------------------- */
function initParallax() {
  const layers = document.querySelectorAll("[data-parallax]");
  if (!layers.length) return;

  // Respeta la preferencia de movimiento reducido del usuario
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;

      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallax || 0.2);
        layer.style.transform = `translateY(${scrollY * speed}px)`;
      });
    },
    { passive: true }
  );
}

/* -------------------------------------------------------------------------
   Botón flotante "volver arriba"
   ------------------------------------------------------------------------- */
function initBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  window.addEventListener(
    "scroll",
    () => {
      button.classList.toggle("is-visible", window.scrollY > 600);
    },
    { passive: true }
  );

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* -------------------------------------------------------------------------
   Lazy loading adicional para navegadores sin soporte nativo de loading="lazy"
   ------------------------------------------------------------------------- */
function initLazyLoad() {
  const supportsNativeLazy = "loading" in HTMLImageElement.prototype;
  if (supportsNativeLazy) return; // el atributo loading="lazy" ya se encarga

  const lazyImages = document.querySelectorAll("img[loading='lazy']");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const img = entry.target;
      if (img.dataset.src) img.src = img.dataset.src;
      observer.unobserve(img);
    });
  });

  lazyImages.forEach((img) => observer.observe(img));
}