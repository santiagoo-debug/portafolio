document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initMenu();
  initGallerySameLoad();
  initScrollReveal();
  initTestimonials();
  initBackToTop();
  initSmoothAnchors();
  document.getElementById('year').textContent = new Date().getFullYear();
});

function initHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const toggleState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  toggleState();
  window.addEventListener('scroll', toggleState, { passive: true });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const inner = document.querySelector('.header-inner');
  if (!toggle || !inner) return;

  toggle.addEventListener('click', () => {
    const isOpen = inner.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  inner.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      inner.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const MENU_DATA = {
  entradas: [
    { nombre: 'Tabla de quesos', desc: 'Selección de quesos madurados con miel y frutos secos.', precio: '$32.000', img: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Carpaccio de res', desc: 'Finas láminas con parmesano, alcaparras y aceite de oliva.', precio: '$28.000', img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=400&auto=format&fit=crop', tag: 'nuevo' },
    { nombre: 'Croquetas de la casa', desc: 'Elaboración artesanal, receta tradicional.', precio: '$22.000', img: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Ensalada de temporada', desc: 'Vegetales frescos seleccionados según la cosecha.', precio: '$24.000', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop' },
  ],
  fuertes: [
    { nombre: 'Corte a la parrilla', desc: 'Cocción lenta con guarniciones de temporada.', precio: '$68.000', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop', tag: 'vendido' },
    { nombre: 'Pasta de la casa', desc: 'Elaborada a diario con salsa artesanal.', precio: '$42.000', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Pescado a la plancha', desc: 'Acompañado de vegetales de temporada.', precio: '$52.000', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=400&auto=format&fit=crop', tag: 'nuevo' },
    { nombre: 'Risotto de la casa', desc: 'Cremoso, elaborado con caldo casero.', precio: '$46.000', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=400&auto=format&fit=crop' },
  ],
  hamburguesas: [
    { nombre: 'Clásica de la casa', desc: 'Carne de res, queso madurado y salsa especial.', precio: '$34.000', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop', tag: 'vendido' },
    { nombre: 'Doble carne y queso', desc: 'Doble porción de carne con queso fundido.', precio: '$40.000', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Vegetariana', desc: 'Base de vegetales y legumbres, receta propia.', precio: '$32.000', img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=400&auto=format&fit=crop', tag: 'nuevo' },
  ],
  pizzas: [
    { nombre: 'Margarita', desc: 'Salsa de tomate, mozzarella y albahaca fresca.', precio: '$36.000', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Cuatro quesos', desc: 'Mezcla de quesos seleccionados.', precio: '$40.000', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop', tag: 'vendido' },
    { nombre: 'Pepperoni', desc: 'Pepperoni artesanal y mozzarella.', precio: '$38.000', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=400&auto=format&fit=crop' },
  ],
  bebidas: [
    { nombre: 'Limonada de la casa', desc: 'Preparada con hierbas frescas.', precio: '$12.000', img: 'https://images.unsplash.com/photo-1523371054106-bbf80586c38c?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Copa de vino', desc: 'Selección de la casa, tinto o blanco.', precio: '$18.000', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Café de especialidad', desc: 'Tueste propio, preparado al momento.', precio: '$8.000', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&auto=format&fit=crop', tag: 'nuevo' },
  ],
  postres: [
    { nombre: 'Postre de temporada', desc: 'Cambia cada mes según el mejor producto disponible.', precio: '$24.000', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop', tag: 'nuevo' },
    { nombre: 'Tarta artesanal', desc: 'Elaboración diaria, receta de la casa.', precio: '$20.000', img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?q=80&w=400&auto=format&fit=crop' },
    { nombre: 'Helado artesanal', desc: 'Variedad de sabores según temporada.', precio: '$16.000', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=400&auto=format&fit=crop', tag: 'vendido' },
  ],
};

function initMenu() {
  const tabs = document.querySelectorAll('.menu-tab');
  const grid = document.getElementById('menuGrid');
  if (!tabs.length || !grid) return;

  const render = (cat) => {
    const items = MENU_DATA[cat] || [];
    grid.innerHTML = '';

    items.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'menu-item';
      card.style.animationDelay = `${index * 0.06}s`;

      const tagLabel = item.tag === 'nuevo' ? 'Nuevo' : item.tag === 'vendido' ? 'Más vendido' : '';
      const tagHtml = tagLabel ? `<span class="menu-item-tag ${item.tag}">${tagLabel}</span>` : '';

      card.innerHTML = `
        <img src="${item.img}" alt="${item.nombre}" loading="lazy">
        <div class="menu-item-body">
          <div class="menu-item-top">
            <h4>${item.nombre}</h4>
            <span class="menu-item-price">${item.precio}</span>
          </div>
          <p class="menu-item-desc">${item.desc}</p>
          ${tagHtml}
        </div>
      `;
      grid.appendChild(card);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      render(tab.dataset.cat);
    });
  });

  render('entradas');
}

function initGallerySameLoad() {
  if ('loading' in HTMLImageElement.prototype) return;

  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.src;
        obs.unobserve(img);
      }
    });
  });
  images.forEach((img) => observer.observe(img));
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.historia-media, .historia-text, .spec-card, .menu-tabs, .masonry img, .testi-card, .horarios, .mapa'
  );
  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

function initTestimonials() {
  const track = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  if (!track || !dotsWrap) return;

  const cards = track.querySelectorAll('.testi-card');
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Ver testimonio ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => {
      cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('button');

  const syncDots = () => {
    let closestIndex = 0;
    let closestDistance = Infinity;
    cards.forEach((card, i) => {
      const distance = Math.abs(card.offsetLeft - track.scrollLeft);
      if (distance < closestDistance) { closestDistance = distance; closestIndex = i; }
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === closestIndex));
  };

  track.addEventListener('scroll', () => {
    window.requestAnimationFrame(syncDots);
  }, { passive: true });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}