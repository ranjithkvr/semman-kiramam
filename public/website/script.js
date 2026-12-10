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
      type: 'photo',
      image: 'assets/hero-bottle.jpg',
      alt: 'Sunflower oil bottle',
      price: 'From ₹350',
      mrp: '',
      badge: 'New launch',
      cta: '',
    },
    {
      name: 'Groundnut Oil',
      upper: 'GROUNDNUT OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'photo',
      image: 'assets/grounut oil.png',
      alt: 'Groundnut oil bottle',
      price: 'From ₹350',
      mrp: '₹425',
      badge: 'Save 18%',
      cta: '',
    },
    {
      name: 'Gingelly Oil',
      upper: 'GINGELLY OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'photo',
      image: 'assets/oil-pour.jpg',
      alt: 'Wood-pressed oil pour',
      price: 'From ₹350',
      mrp: '',
      badge: 'New launch',
      cta: '',
    },
    {
      name: 'Coconut Oil',
      upper: 'VIRGIN COCONUT OIL',
      sizes: '250ML · 500ML · 1L · 5L',
      type: 'photo',
      image: 'assets/showcase-lineup.jpg',
      alt: 'Cold-pressed oil lineup',
      price: 'From ₹350',
      mrp: '',
      badge: 'New launch',
      cta: '',
    },
    {
      name: 'Cashew Jumbo Halves (250G)',
      upper: 'CASHEW JUMBO HALVES',
      sizes: '250G',
      type: 'photo',
      image: 'assets/cashew-jumbo-halves-250g.png',
      alt: 'Cashew Jumbo Halves 250g pack',
      price: '₹275',
      mrp: '₹335',
      badge: 'Save 18%',
      cta: '',
    },
    {
      name: 'Cashew W180 (500 Gm)',
      upper: 'CASHEW W180',
      sizes: '500G',
      type: 'photo',
      image: 'assets/cashew-w180-500g.png',
      alt: 'Cashew W180 pack',
      price: '₹810',
      mrp: '₹970',
      badge: 'Save 16%',
      cta: '',
    },
    {
      name: 'Cashews W240 (250 Gms)',
      upper: 'CASHEWS W240',
      sizes: '250G',
      type: 'photo',
      image: 'assets/cashew-w240-250g.png',
      alt: 'Cashew W240 250g pack',
      price: '₹640',
      mrp: '₹770',
      badge: 'Save 17%',
      cta: '',
    },
    {
      name: 'Cashews W320 (500 Gms)',
      upper: 'CASHEWS W320',
      sizes: '500G',
      type: 'photo',
      image: 'assets/cashew-w320-500g.png',
      alt: 'Cashew W320 500g pack',
      price: '₹570',
      mrp: '₹690',
      badge: 'Save 17%',
      cta: '',
    },
    {
      name: 'Cashews Natural Wholes (500 Gms)',
      upper: 'CASHEWS NATURAL WHOLES',
      sizes: '500G',
      type: 'photo',
      image: 'assets/cashew-natural-wholes-500g.png',
      alt: 'Cashew Natural Wholes 500g pack',
      price: '₹550',
      mrp: '₹670',
      badge: 'Save 18%',
      cta: '',
    },
    {
      name: 'Bulk 5L Tin',
      upper: '5L FAMILY & WHOLESALE TIN',
      sizes: '5L · 15L · BULK ORDERS',
      type: 'photo',
      image: 'assets/images/groundnut-tin.png',
      alt: 'Bulk groundnut oil tin',
      price: 'From ₹1,649',
      mrp: '',
      badge: 'Bulk offer',
      cta: '',
    },
  ].filter((item) => item.name === 'Groundnut Oil' || item.name === 'Coconut Oil' || item.name.startsWith('Cashew') || item.name === 'Bulk 5L Tin');

  const productsGrid = document.getElementById('productsGrid');
  const productsCount = document.getElementById('productsCount');
  const productsSort = document.getElementById('productsSort');

  function priceValue(label) {
    const m = String(label || '').replace(/,/g, '').match(/(\d+)/);
    return m ? Number(m[1]) : 0;
  }

  function renderProducts(sortBy) {
    if (!productsGrid) return;
    const items = PRODUCTS.slice();
    if (sortBy === 'price-asc') items.sort((a, b) => priceValue(a.price) - priceValue(b.price));
    else if (sortBy === 'price-desc') items.sort((a, b) => priceValue(b.price) - priceValue(a.price));
    else if (sortBy === 'name-asc') items.sort((a, b) => a.name.localeCompare(b.name));

    if (productsCount) productsCount.textContent = `${items.length} products`;

    productsGrid.innerHTML = items.map(
      (item) => `
        <a class="product-card" data-hover-card="true" href="../product?product=${encodeURIComponent(item.name)}" target="_top" aria-label="View ${item.name}">
          <div class="product-card-media">
            <div class="product-card-visual">
              <img class="product-card-photo" src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async" />
              ${item.badge ? '<span class="product-badge">' + item.badge + '</span>' : ''}
              <span class="product-card-add" aria-hidden="true">${item.mrp ? 'Choose pack' : 'Details'} <span class="material-symbols-outlined">${item.mrp ? 'shopping_cart' : 'arrow_forward'}</span></span>
            </div>
          </div>
          <div class="product-card-body">
            <p class="product-card-name">${item.name}${item.sizes ? ' - ' + item.sizes : ''}</p>
            <div class="product-card-rating"><span class="material-symbols-outlined" aria-hidden="true">star_outline</span><span>No reviews yet</span></div>
            ${item.mrp ? '<p class="product-card-mrp-row">MRP <span class="product-card-mrp">' + item.mrp + '</span></p>' : ''}
            <div class="product-card-price-panel" ${item.mrp ? '' : 'hidden'}>
              <div class="product-card-price-main">
                <div><span class="product-card-price-label">YOUR PRICE</span><span class="product-card-price">${item.price}</span></div>
                ${item.mrp ? '<span class="product-card-price-badge">Save ₹' + (priceValue(item.mrp) - priceValue(item.price)).toLocaleString('en-IN') + '</span>' : ''}
              </div>
              <div class="product-card-price-footer"><span class="material-symbols-outlined" aria-hidden="true">lock</span><span>UPI / WhatsApp payment at checkout</span></div>
            </div>
            ${item.mrp ? '' : '<p class="product-card-unavailable">Contact us for pricing</p>'}
          </div>
        </a>
      `
    ).join('');
  }

  renderProducts(productsSort ? productsSort.value : 'featured');
  productsSort?.addEventListener('change', () => renderProducts(productsSort.value));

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
    showToast('Inquiry received! Our mill team will reply within one business day.');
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
