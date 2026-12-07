(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================
  // 0. Procedural Botanical Sunflower Geometry (Hero Left)
  // =========================================================
  function buildSunflowerHero() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const backGroup = document.getElementById('sunflowerBackPetals');
    const frontGroup = document.getElementById('sunflowerFrontPetals');
    const seedsGroup = document.getElementById('sunflowerSeeds');
    if (!backGroup || !frontGroup || !seedsGroup) return;

    const petalCount = 24;
    for (let i = 0; i < petalCount; i++) {
      const angleBack = (i * 360) / petalCount + 7.5;
      const backPetal = document.createElementNS(svgNS, 'path');
      backPetal.setAttribute('d', 'M0,-70 C15,-112 18,-156 0,-182 C-18,-156 -15,-112 0,-70 Z');
      backPetal.setAttribute('fill', 'url(#petalBack)');
      backPetal.setAttribute('stroke', '#A93F0A');
      backPetal.setAttribute('stroke-width', '1.2');
      backPetal.setAttribute('transform', `rotate(${angleBack})`);
      backGroup.appendChild(backPetal);

      const angleFront = (i * 360) / petalCount;
      const frontPetal = document.createElementNS(svgNS, 'path');
      frontPetal.setAttribute('d', 'M0,-68 C17,-108 19,-150 0,-174 C-19,-150 -17,-108 0,-68 Z');
      frontPetal.setAttribute('fill', 'url(#petalFront)');
      frontPetal.setAttribute('stroke', '#C95A10');
      frontPetal.setAttribute('stroke-width', '1.1');
      frontPetal.setAttribute('transform', `rotate(${angleFront})`);
      frontGroup.appendChild(frontPetal);
    }

    // Golden-angle Fibonacci seed spiral inside disk
    const goldenAngle = 137.508 * (Math.PI / 180);
    for (let n = 1; n <= 135; n++) {
      const r = 5.8 * Math.sqrt(n);
      if (r > 69) break;
      const theta = n * goldenAngle;
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', (r * Math.cos(theta)).toFixed(1));
      dot.setAttribute('cy', (r * Math.sin(theta)).toFixed(1));
      dot.setAttribute('r', n < 35 ? '2.2' : '2.8');
      dot.setAttribute('fill', n % 3 === 0 ? '#D18A2E' : '#854B1B');
      dot.setAttribute('opacity', '0.82');
      seedsGroup.appendChild(dot);
    }
  }
  buildSunflowerHero();

  // =========================================================
  // 1. Products Grid (oil range and current cashew SKUs)
  // =========================================================
  const PRODUCTS = [
    {
      name: 'Sunflower Oil',
      upper: 'COLD-PRESSED SUNFLOWER OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'bottle',
      fill: '#F7C93B',
      labelBg: '#FFF7E0',
      accent: '#D96812',
    },
    {
      name: 'Groundnut Oil',
      upper: 'GROUNDNUT OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'bottle',
      fill: '#E8A825',
      labelBg: '#F6E8CC',
      accent: '#C84B1D',
    },
    {
      name: 'Gingelly Oil',
      upper: 'GINGELLY OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'bottle',
      fill: '#9C4D15',
      labelBg: '#F6E8CC',
      accent: '#4C5520',
    },
    {
      name: 'Coconut Oil',
      upper: 'VIRGIN COCONUT OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'bottle',
      fill: '#F3EFE4',
      labelBg: '#EFE4D4',
      accent: '#3B6E22',
    },
    {
      name: 'TRV Cashew Jumbo Halves (250G)',
      upper: 'TRV CASHEW JUMBO HALVES',
      sizes: '250G',
      type: 'jar',
      fill: '#EAD7B0',
      labelBg: '#FAF6F1',
      accent: '#C84B1D',
    },
    {
      name: 'TRV Cashew W180 (500 Gm)',
      upper: 'TRV CASHEW W180',
      sizes: '500G',
      type: 'jar',
      fill: '#DFBE86',
      labelBg: '#FAF6F1',
      accent: '#4C5520',
    },
    {
      name: 'TRV CASHEWS W240 (250 Gms)',
      upper: 'TRV CASHEWS W240',
      sizes: '250G',
      type: 'jar',
      fill: '#C69F68',
      labelBg: '#FAF6F1',
      accent: '#3A220E',
    },
    {
      name: 'TRV CASHEWS W320 (500 Gms)',
      upper: 'TRV CASHEWS W320',
      sizes: '500G',
      type: 'jar',
      fill: '#EAD7B0',
      labelBg: '#FAF6F1',
      accent: '#C84B1D',
    },
    {
      name: 'TRV - Cashews Natural Wholes (500 Gms)',
      upper: 'TRV CASHEWS NATURAL WHOLES',
      sizes: '500G',
      type: 'jar',
      fill: '#DFBE86',
      labelBg: '#FAF6F1',
      accent: '#4C5520',
    },
    {
      name: 'Bulk 5L Tin',
      upper: '5L FAMILY & WHOLESALE TIN',
      sizes: '5L · 15L · BULK ORDERS',
      type: 'tin',
      fill: '#D8D4C9',
      labelBg: '#F6E8CC',
      accent: '#E8542B',
    },
  ];

  function createProductSvg(item) {
    if (item.type === 'tin') {
      return `
        <svg viewBox="0 0 110 150" fill="none" aria-hidden="true">
          <rect x="26" y="10" width="16" height="8" rx="2" fill="#8C867A" />
          <path d="M68 12C68 7 76 7 76 12V18H68V12Z" stroke="#7A7469" stroke-width="2.5" />
          <rect x="18" y="18" width="74" height="122" rx="8" fill="${item.fill}" stroke="#3A220E" stroke-width="2.5" />
          <rect x="25" y="38" width="60" height="82" rx="6" fill="${item.labelBg}" stroke="${item.accent}" stroke-width="2" />
          <text x="55" y="66" text-anchor="middle" fill="#3A220E" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10">SEMMAN</text>
          <text x="55" y="78" text-anchor="middle" fill="${item.accent}" font-family="Barlow Condensed, sans-serif" font-weight="700" font-size="9" letter-spacing="1">KIRAMAM</text>
          <circle cx="55" cy="99" r="10" fill="${item.accent}" opacity="0.9" />
          <path d="M55 92C58 96 60 99 60 101.5C60 104 57.8 106 55 106C52.2 106 50 104 50 101.5C50 99 52 96 55 92Z" fill="#FAF6F1" />
        </svg>
      `;
    }

    if (item.type === 'jar') {
      return `
        <svg viewBox="0 0 110 150" fill="none" aria-hidden="true">
          <rect x="30" y="14" width="50" height="14" rx="4" fill="#7D522D" stroke="#3A220E" stroke-width="2.4" />
          <rect x="22" y="28" width="66" height="112" rx="18" fill="${item.fill}" stroke="#3A220E" stroke-width="2.5" />
          <circle cx="42" cy="46" r="7" fill="#F5E6C8" opacity="0.8" />
          <circle cx="67" cy="52" r="8" fill="#F5E6C8" opacity="0.8" />
          <circle cx="54" cy="122" r="7" fill="#F5E6C8" opacity="0.8" />
          <rect x="26" y="54" width="58" height="58" rx="6" fill="${item.labelBg}" stroke="${item.accent}" stroke-width="2" />
          <text x="55" y="75" text-anchor="middle" fill="#3A220E" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="9.5">SEMMAN</text>
          <text x="55" y="87" text-anchor="middle" fill="${item.accent}" font-family="Barlow Condensed, sans-serif" font-weight="700" font-size="8.5" letter-spacing="1">CASHEWS</text>
          <path d="M45 98C47 93 54 93 55 97C56 101 51 105 47 103" stroke="${item.accent}" stroke-width="3" stroke-linecap="round" />
          <path d="M59 99C61 94 67 94 68 98C69 102 64 106 60 104" stroke="#4C5520" stroke-width="3" stroke-linecap="round" />
        </svg>
      `;
    }

    // Classic cold-pressed glass bottle
    return `
      <svg viewBox="0 0 110 150" fill="none" aria-hidden="true">
        <rect x="43" y="8" width="24" height="11" rx="3" fill="#C79C69" stroke="#3A220E" stroke-width="2.2" />
        <path d="M44 19H66V40C66 47 78 52 78 65V130C78 136 73 141 67 141H43C37 141 32 136 32 130V65C32 52 44 47 44 40V19Z" fill="${item.fill}" stroke="#3A220E" stroke-width="2.5" />
        <path d="M39 66C39 58 45 53 45 53" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round" />
        <rect x="34" y="68" width="42" height="54" rx="4" fill="${item.labelBg}" stroke="${item.accent}" stroke-width="1.8" />
        <text x="55" y="86" text-anchor="middle" fill="#3A220E" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="8.2">SEMMAN</text>
        <text x="55" y="96" text-anchor="middle" fill="${item.accent}" font-family="Barlow Condensed, sans-serif" font-weight="700" font-size="7.4" letter-spacing="0.8">KIRAMAM</text>
        <rect x="34" y="108" width="42" height="8" fill="${item.accent}" />
      </svg>
    `;
  }

  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) {
    productsGrid.innerHTML = PRODUCTS.map(
      (item) => `
        <a class="product-card" data-hover-card="true" href="/product?product=${encodeURIComponent(item.name)}" target="_top" aria-label="Add ${item.name}">
          <div class="product-card-visual">
            ${createProductSvg(item)}
          </div>
          <div class="product-label-area">
            <span class="product-resting-title">${item.upper}</span>
            <div class="product-hover-reveal">
              <span class="product-hover-name">${item.name}</span>
              <span class="product-hover-sizes">${item.sizes}</span>
            </div>
          </div>
          ${item.type === 'jar' ? `
            <span class="product-card-add">ADD</span>
          ` : ''}
        </a>
      `
    ).join('');
  }

  // =========================================================
  // 2. Scroll Reveal & Word-by-Word Choreography
  // =========================================================
  const aboutTitle = document.querySelector('[data-split-words]');
  if (aboutTitle) {
    const words = aboutTitle.querySelectorAll('.about-word');
    words.forEach((word, i) => {
      word.style.transitionDelay = `${i * 75}ms`;
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document
    .querySelectorAll('[data-split-words], [data-fade-animation], [data-mask-reveal], [data-cta-animation="trigger"]')
    .forEach((el) => revealObserver.observe(el));

  // =========================================================
  // 3. Scroll-Driven Map Route Draw & Subtle Edge Parallax
  // =========================================================
  const aboutSection = document.getElementById('about');
  const routeMaskPath = document.getElementById('routeMaskPath');
  const routeArrow = document.getElementById('routeArrow');
  const heroLeft = document.querySelector('.home-header_img.is-left');
  const heroRight = document.querySelector('.home-header_img.is-right');
  const aboutPhotoLeft = document.querySelector('.about-photo-left');
  const aboutCollageRight = document.querySelector('.about-collage-right');

  let routeLength = 0;
  if (routeMaskPath) {
    routeLength = routeMaskPath.getTotalLength();
    if (!prefersReducedMotion) {
      routeMaskPath.style.strokeDasharray = `${routeLength}`;
      routeMaskPath.style.strokeDashoffset = `${routeLength}`;
    } else {
      routeArrow?.classList.add('is-drawn');
    }
  }

  function updateScrollEffects() {
    const y = window.scrollY;
    const vh = window.innerHeight;

    // Gentle hero corner parallax
    if (!prefersReducedMotion) {
      const heroShift = Math.min(y, vh) * 0.08;
      if (heroLeft) heroLeft.style.transform = `translateY(${heroShift.toFixed(1)}px)`;
      if (heroRight) heroRight.style.transform = `translateY(${(-heroShift * 0.7).toFixed(1)}px)`;
    }

    // About route progressive draw + side photo parallax
    if (aboutSection && routeMaskPath && !prefersReducedMotion) {
      const rect = aboutSection.getBoundingClientRect();
      const progress = Math.min(Math.max((vh * 0.85 - rect.top) / (vh * 0.7), 0), 1);
      routeMaskPath.style.strokeDashoffset = `${(routeLength * (1 - progress)).toFixed(1)}`;
      routeArrow?.classList.toggle('is-drawn', progress > 0.88);

      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      if (aboutPhotoLeft) {
        aboutPhotoLeft.style.transform = `translateY(calc(-48% + ${(centerOffset * 28).toFixed(1)}px))`;
      }
      if (aboutCollageRight) {
        aboutCollageRight.style.transform = `translateY(calc(-50% - ${(centerOffset * 32).toFixed(1)}px))`;
      }
    }
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollEffects();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // =========================================================
  // 4. FAQ Accordion
  // =========================================================
  document.querySelectorAll('.faq_item').forEach((item) => {
    const trigger = item.querySelector('.faq_trigger');
    const panel = item.querySelector('.faq_panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
    });
  });

  // =========================================================
  // 5. Contact Modal & Product Click Pre-Fill
  // =========================================================
  const contactModal = document.getElementById('contactModal');
  const modalClose = document.getElementById('modalClose');
  const inquiryForm = document.getElementById('inquiryForm');
  const projectTextarea = document.getElementById('projectTextarea');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function openModal(prefillProduct = '') {
    if (!contactModal) return;
    if (prefillProduct && projectTextarea) {
      projectTextarea.value = `Interested in ${prefillProduct} — please share pack details and the fresh press schedule.`;
    }
    contactModal.classList.add('is-open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!contactModal) return;
    contactModal.classList.remove('is-open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-modal').forEach((btn) => {
    btn.addEventListener('click', () => openModal());
  });

  modalClose?.addEventListener('click', closeModal);
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
    inquiryForm.reset();
    showToast('Inquiry received! Our Panruti wood-mill team will reply within one business day.');
  });

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3600);
  }
})();
