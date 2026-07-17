/* ==========================================================================
   NOIRE — Luxury Footwear Atelier
   script.js — Vanilla JS: cart, wishlist, filtering, search, modals,
   scroll reveal, counters, accordion, forms, toasts, localStorage.
   ========================================================================== */

(() => {
  'use strict';

  /* ========================================================================
     PRODUCT DATA
     ======================================================================== */
  const PRODUCTS = [
    {
      id: 'nr-obs-001',
      name: 'Onyx Runner',
      category: 'running',
      price: 289,
      originalPrice: 340,
      rating: 4.9,
      reviews: 312,
      isNew: false,
      discount: 15,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=700&auto=format&fit=crop',
      desc: 'Engineered mesh upper paired with a carbon-plate midsole. Built in Milan for the mile that matters — light enough to forget, durable enough to trust.',
      specs: { Upper: 'Engineered Mesh', Sole: 'Carbon-Plate EVA', Weight: '265g', Origin: 'Milan, IT' },
      sizes: [7, 8, 9, 10, 11, 12]
    },
    {
      id: 'nr-ivc-002',
      name: 'Ivory Court',
      category: 'basketball',
      price: 319,
      originalPrice: 319,
      rating: 4.8,
      reviews: 198,
      isNew: true,
      discount: 0,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=700&auto=format&fit=crop',
      desc: 'High-top stability wrapped in a featherweight cage. Ankle support that doesn\'t sacrifice a single degree of range.',
      specs: { Upper: 'Synthetic Cage', Sole: 'Zoom-Air Blend', Weight: '340g', Origin: 'Milan, IT' },
      sizes: [7, 8, 9, 10, 11, 12, 13]
    },
    {
      id: 'nr-brs-003',
      name: 'Bronze Suede',
      category: 'lifestyle',
      price: 259,
      originalPrice: 299,
      rating: 4.9,
      reviews: 421,
      isNew: false,
      discount: 13,
      image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=700&auto=format&fit=crop',
      desc: 'Off-duty suede, on-duty comfort. Hand-finished bronze eyelets and a cushioned cork footbed that molds to you.',
      specs: { Upper: 'Full Suede', Sole: 'Cork & Rubber', Weight: '310g', Origin: 'Milan, IT' },
      sizes: [6, 7, 8, 9, 10, 11]
    },
    {
      id: 'nr-slt-004',
      name: 'Slate Trainer',
      category: 'casual',
      price: 229,
      originalPrice: 229,
      rating: 4.7,
      reviews: 156,
      isNew: false,
      discount: 0,
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=700&auto=format&fit=crop',
      desc: 'The everyday shoe that never looks tired. Canvas and leather trim, stitched down for a low profile that pairs with anything.',
      specs: { Upper: 'Canvas & Leather', Sole: 'Vulcanized Rubber', Weight: '280g', Origin: 'Milan, IT' },
      sizes: [7, 8, 9, 10, 11]
    },
    {
      id: 'nr-mrb-005',
      name: 'Marble White',
      category: 'sneakers',
      price: 275,
      originalPrice: 320,
      rating: 4.8,
      reviews: 289,
      isNew: false,
      discount: 14,
      image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=700&auto=format&fit=crop',
      desc: 'A clean-slate sneaker in full-grain white leather. Ages into a patina that\'s uniquely yours after a hundred wears.',
      specs: { Upper: 'Full-Grain Leather', Sole: 'Gum Rubber', Weight: '295g', Origin: 'Milan, IT' },
      sizes: [6, 7, 8, 9, 10, 11, 12]
    },
    {
      id: 'nr-cbn-006',
      name: 'Carbon Stride',
      category: 'running',
      price: 349,
      originalPrice: 349,
      rating: 5.0,
      reviews: 87,
      isNew: true,
      discount: 0,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=700&auto=format&fit=crop',
      desc: 'Our flagship racer. Full-length carbon plate, nitrogen-infused foam — the fastest thing we\'ve ever hand-built.',
      specs: { Upper: 'Knit Composite', Sole: 'N2 Foam + Carbon', Weight: '215g', Origin: 'Milan, IT' },
      sizes: [7, 8, 9, 10, 11, 12]
    },
    {
      id: 'nr-mdn-007',
      name: 'Midnight High',
      category: 'basketball',
      price: 299,
      originalPrice: 349,
      rating: 4.6,
      reviews: 134,
      isNew: false,
      discount: 14,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=700&auto=format&fit=crop',
      desc: 'All-black high-top built for the court and the street in equal measure. Padded collar, zero break-in time.',
      specs: { Upper: 'Leather & Mesh', Sole: 'Air-Cushion EVA', Weight: '355g', Origin: 'Milan, IT' },
      sizes: [8, 9, 10, 11, 12, 13]
    },
    {
      id: 'nr-hrt-008',
      name: 'Heritage Oxford',
      category: 'casual',
      price: 265,
      originalPrice: 265,
      rating: 4.9,
      reviews: 203,
      isNew: false,
      discount: 0,
      image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=700&auto=format&fit=crop',
      desc: 'A modern oxford built on our sneaker last. Boardroom on top, all-day comfort underneath.',
      specs: { Upper: 'Calfskin Leather', Sole: 'Leather & Rubber', Weight: '320g', Origin: 'Milan, IT' },
      sizes: [7, 8, 9, 10, 11, 12]
    }
  ];

  /* ========================================================================
     STATE — persisted to localStorage
     ======================================================================== */
  const STORAGE_KEYS = { cart: 'noire_cart', wishlist: 'noire_wishlist' };

  let cart = loadFromStorage(STORAGE_KEYS.cart, []);
  let wishlist = loadFromStorage(STORAGE_KEYS.wishlist, []);
  let currentFilter = 'all';
  let currentModalProduct = null;
  let selectedSize = null;

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Could not read from localStorage:', e);
      return fallback;
    }
  }
  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Could not write to localStorage:', e);
    }
  }

  /* ========================================================================
     DOM READY
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initScrollProgress();
    initHeader();
    initMobileNav();
    initSearch();
    renderProducts();
    initFilterBar();
    initScrollReveal();
    initCounters();
    initAccordion();
    initTestimonialSlider();
    initModals();
    initDrawers();
    initForms();
    initBackToTop();
    initFooterYear();
    updateCartUI();
    updateWishlistUI();
  });

  /* ========================================================================
     LOADER
     ======================================================================== */
  function initLoader() {
    const loader = document.getElementById('loader');
    const fill = document.getElementById('loaderBarFill');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 22;
      if (progress >= 100) {
        progress = 100;
        fill.style.width = progress + '%';
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('hidden');
          document.body.style.overflow = '';
        }, 350);
      } else {
        fill.style.width = progress + '%';
      }
    }, 180);

    // Safety: never lock the page for more than ~2.5s
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2500);
  }

  /* ========================================================================
     CURSOR EFFECTS (desktop only — decorative)
     ======================================================================== */
  function initCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, .product-card, input, textarea, .category-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) ring.classList.add('ring-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) ring.classList.remove('ring-hover');
    });
  }

  /* ========================================================================
     SCROLL PROGRESS BAR
     ======================================================================== */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ========================================================================
     STICKY HEADER
     ======================================================================== */
  function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ========================================================================
     MOBILE NAVIGATION
     ======================================================================== */
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     SEARCH
     ======================================================================== */
  function initSearch() {
    const toggle = document.getElementById('searchToggle');
    const panel = document.getElementById('searchPanel');
    const closeBtn = document.getElementById('searchClose');
    const input = document.getElementById('searchInput');
    const resultsEl = document.getElementById('searchResults');

    function openSearch() {
      panel.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      setTimeout(() => input.focus(), 350);
    }
    function closeSearch() {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      input.value = '';
      resultsEl.innerHTML = '';
    }

    toggle.addEventListener('click', () => {
      panel.classList.contains('open') ? closeSearch() : openSearch();
    });
    closeBtn.addEventListener('click', closeSearch);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('open')) closeSearch();
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { resultsEl.innerHTML = ''; return; }

      const matches = PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        resultsEl.innerHTML = `<div class="search-empty">No pieces match "${escapeHtml(input.value)}".</div>`;
        return;
      }

      resultsEl.innerHTML = matches.map((p) => `
        <div class="search-result-item" data-id="${p.id}" role="button" tabindex="0">
          <img src="${p.image}" alt="${p.name}" loading="lazy" width="50" height="50" />
          <div>
            <h5>${p.name}</h5>
            <span>$${p.price.toFixed(2)}</span>
          </div>
        </div>
      `).join('');

      resultsEl.querySelectorAll('.search-result-item').forEach((item) => {
        item.addEventListener('click', () => {
          openProductModal(item.dataset.id);
          closeSearch();
        });
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') item.click();
        });
      });
    });
  }

  /* ========================================================================
     RENDER PRODUCTS
     ======================================================================== */
  function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = PRODUCTS.map((p, i) => buildProductCard(p, i)).join('');
    attachProductCardEvents();
  }

  function buildProductCard(p, index) {
    const inWishlist = wishlist.includes(p.id);
    const starsHtml = renderStars(p.rating);
    return `
      <article class="product-card" data-category="${p.category}" data-id="${p.id}" style="animation-delay:${index * 0.05}s">
        <div class="product-media" data-id="${p.id}" role="button" tabindex="0" aria-label="View details for ${p.name}">
          ${p.discount > 0 ? `<span class="product-badge">-${p.discount}%</span>` : ''}
          ${p.isNew ? `<span class="product-badge badge-new">New</span>` : ''}
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${p.id}" aria-label="${inWishlist ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${inWishlist}">
            <i class="fa-${inWishlist ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <img src="${p.image}" alt="${p.name} — ${p.category} shoe" loading="lazy" width="500" height="500" />
          <span class="product-quickview">Quick View</span>
        </div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating">
            <span class="stars">${starsHtml}</span>
            <span>${p.rating.toFixed(1)} (${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">$${p.price.toFixed(2)}</span>
            ${p.originalPrice > p.price ? `<span class="price-original">$${p.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-cart-btn" data-id="${p.id}">
            <i class="fa-solid fa-bag-shopping"></i>
            <span>Add to Cart</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    for (let i = full + (half ? 1 : 0); i < 5; i++) html += '<i class="fa-regular fa-star"></i>';
    return html;
  }

  function attachProductCardEvents() {
    // Add to cart
    document.querySelectorAll('.add-cart-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.id);
        btn.classList.add('added');
        btn.innerHTML = `<i class="fa-solid fa-check"></i><span>Added</span>`;
        setTimeout(() => {
          btn.classList.remove('added');
          btn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i><span>Add to Cart</span>`;
        }, 1500);
      });
    });

    // Wishlist toggle
    document.querySelectorAll('.wishlist-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.id);
      });
    });

    // Quick view / open modal
    document.querySelectorAll('.product-media').forEach((media) => {
      media.addEventListener('click', () => openProductModal(media.dataset.id));
      media.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openProductModal(media.dataset.id);
      });
    });
  }

  /* ========================================================================
     PRODUCT FILTERING
     ======================================================================== */
  function initFilterBar() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentFilter = btn.dataset.filter;
        applyFilter();
      });
    });

    // Category cards also drive the filter + scroll to best sellers
    document.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        const filter = card.dataset.filter;
        currentFilter = filter;
        filterBtns.forEach((b) => {
          const match = b.dataset.filter === filter;
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', match);
        });
        applyFilter();
        document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function applyFilter() {
    const cards = document.querySelectorAll('#productGrid .product-card');
    let visibleCount = 0;
    cards.forEach((card) => {
      const show = currentFilter === 'all' || card.dataset.category === currentFilter;
      card.classList.toggle('hiding', !show);
      if (show) visibleCount++;
    });
    showToast(`Showing ${visibleCount} ${currentFilter === 'all' ? 'products' : currentFilter + ' styles'}`, 'fa-solid fa-filter');
  }

  /* ========================================================================
     SCROLL REVEAL ANIMATIONS
     ======================================================================== */
  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('revealed'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    targets.forEach((t) => observer.observe(t));
  }

  /* ========================================================================
     COUNTER ANIMATIONS
     ======================================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!('IntersectionObserver' in window)) {
      counters.forEach((c) => { c.textContent = c.dataset.count; });
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => observer.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out-expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     FAQ ACCORDION
     ======================================================================== */
  function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    items.forEach((item) => {
      const header = item.querySelector('.accordion-header');
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach((i) => {
          i.classList.remove('active');
          i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          header.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     TESTIMONIAL SLIDER
     ======================================================================== */
  function initTestimonialSlider() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonialDots');
    let current = 0;
    let autoTimer;

    dotsContainer.innerHTML = Array.from(cards).map((_, i) =>
      `<button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Show testimonial ${i + 1}"></button>`
    ).join('');
    const dots = dotsContainer.querySelectorAll('.testimonial-dot');

    function show(index) {
      cards.forEach((c, i) => c.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
      current = index;
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        show(parseInt(dot.dataset.index, 10));
        resetAutoplay();
      });
    });

    function nextSlide() { show((current + 1) % cards.length); }
    function resetAutoplay() {
      clearInterval(autoTimer);
      autoTimer = setInterval(nextSlide, 5500);
    }
    resetAutoplay();
  }

  /* ========================================================================
     CART LOGIC
     ======================================================================== */
  function addToCart(productId, size = null) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenSize = size || (product.sizes ? product.sizes[Math.floor(product.sizes.length / 2)] : null);
    const existing = cart.find((item) => item.id === productId && item.size === chosenSize);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, size: chosenSize, qty: 1 });
    }

    saveToStorage(STORAGE_KEYS.cart, cart);
    updateCartUI();
    showToast(`${product.name} added to your bag`, 'fa-solid fa-bag-shopping', 'success');
  }

  function updateCartQty(productId, size, delta) {
    const item = cart.find((i) => i.id === productId && i.size === size);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => !(i.id === productId && i.size === size));
    }
    saveToStorage(STORAGE_KEYS.cart, cart);
    updateCartUI();
  }

  function removeFromCart(productId, size) {
    cart = cart.filter((i) => !(i.id === productId && i.size === size));
    saveToStorage(STORAGE_KEYS.cart, cart);
    updateCartUI();
    showToast('Item removed from bag', 'fa-solid fa-trash');
  }

  function updateCartUI() {
    const itemsContainer = document.getElementById('cartItems');
    const emptyEl = document.getElementById('cartEmpty');
    const footerEl = document.getElementById('cartFooter');
    const countBadge = document.getElementById('cartCount');
    const drawerCount = document.getElementById('cartDrawerCount');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    countBadge.textContent = totalQty;
    countBadge.classList.toggle('show', totalQty > 0);
    drawerCount.textContent = `(${totalQty})`;

    // Clear existing rendered items (keep the empty-state element in DOM)
    itemsContainer.querySelectorAll('.cart-item').forEach((el) => el.remove());

    if (cart.length === 0) {
      emptyEl.classList.remove('hidden');
      footerEl.style.display = 'none';
      return;
    }

    emptyEl.classList.add('hidden');
    footerEl.style.display = 'block';

    let subtotal = 0;
    cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return;
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy" width="78" height="78" />
        <div class="cart-item-info">
          <h5>${product.name}</h5>
          <span class="cart-item-meta">${item.size ? `Size ${item.size} · ` : ''}${product.category}</span>
          <div class="qty-control">
            <button class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
          </div>
          <span class="cart-item-price">$${lineTotal.toFixed(2)}</span>
        </div>
        <button class="remove-btn" aria-label="Remove ${product.name} from bag"><i class="fa-solid fa-xmark"></i></button>
      `;

      row.querySelector('[data-action="inc"]').addEventListener('click', () => updateCartQty(item.id, item.size, 1));
      row.querySelector('[data-action="dec"]').addEventListener('click', () => updateCartQty(item.id, item.size, -1));
      row.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id, item.size));

      itemsContainer.appendChild(row);
    });

    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${subtotal.toFixed(2)}`;
  }

  /* ========================================================================
     WISHLIST LOGIC
     ======================================================================== */
  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      showToast(`${product.name} removed from wishlist`, 'fa-regular fa-heart');
    } else {
      wishlist.push(productId);
      showToast(`${product.name} added to wishlist`, 'fa-solid fa-heart', 'success');
    }
    saveToStorage(STORAGE_KEYS.wishlist, wishlist);
    updateWishlistUI();
    syncWishlistButtons();
  }

  function syncWishlistButtons() {
    document.querySelectorAll('.wishlist-btn').forEach((btn) => {
      const active = wishlist.includes(btn.dataset.id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active);
      btn.innerHTML = `<i class="fa-${active ? 'solid' : 'regular'} fa-heart"></i>`;
    });
  }

  function updateWishlistUI() {
    const itemsContainer = document.getElementById('wishlistItems');
    const emptyEl = document.getElementById('wishlistEmpty');
    const countBadge = document.getElementById('wishlistCount');
    const drawerCount = document.getElementById('wishlistDrawerCount');

    countBadge.textContent = wishlist.length;
    countBadge.classList.toggle('show', wishlist.length > 0);
    drawerCount.textContent = `(${wishlist.length})`;

    itemsContainer.querySelectorAll('.wishlist-item').forEach((el) => el.remove());

    if (wishlist.length === 0) {
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');

    wishlist.forEach((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;

      const row = document.createElement('div');
      row.className = 'wishlist-item';
      row.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy" width="78" height="78" />
        <div class="wishlist-item-info">
          <h5>${product.name}</h5>
          <span class="cart-item-meta">$${product.price.toFixed(2)}</span>
          <div class="wishlist-item-actions">
            <button data-action="add-cart"><i class="fa-solid fa-bag-shopping"></i> Add to Bag</button>
            <button data-action="remove"><i class="fa-solid fa-xmark"></i> Remove</button>
          </div>
        </div>
      `;
      row.querySelector('[data-action="add-cart"]').addEventListener('click', () => addToCart(product.id));
      row.querySelector('[data-action="remove"]').addEventListener('click', () => toggleWishlist(product.id));

      itemsContainer.appendChild(row);
    });
  }

  /* ========================================================================
     PRODUCT DETAIL MODAL
     ======================================================================== */
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    currentModalProduct = product;
    selectedSize = product.sizes ? product.sizes[Math.floor(product.sizes.length / 2)] : null;

    const modal = document.getElementById('productModal');
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    const inWishlist = wishlist.includes(product.id);

    content.innerHTML = `
      <div class="modal-media">
        ${product.discount > 0 ? `<span class="product-badge">-${product.discount}%</span>` : ''}
        <img src="${product.image}" alt="${product.name}" width="500" height="500" />
      </div>
      <div class="modal-info">
        <span class="product-category">${product.category}</span>
        <h2 id="modalTitle">${product.name}</h2>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span>${product.rating.toFixed(1)} · ${product.reviews} reviews</span>
        </div>
        <p class="modal-desc">${product.desc}</p>
        <div class="modal-price-row">
          <span class="price-current">$${product.price.toFixed(2)}</span>
          ${product.originalPrice > product.price ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        <ul class="modal-specs">
          ${Object.entries(product.specs).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}
        </ul>
        <div class="size-select">
          <h5>Select Size (US)</h5>
          <div class="size-options" id="modalSizeOptions">
            ${product.sizes.map((s) => `<button class="size-opt ${s === selectedSize ? 'selected' : ''}" data-size="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" id="modalAddCart">
            <i class="fa-solid fa-bag-shopping"></i><span>Add to Cart</span>
          </button>
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}" id="modalWishlistBtn" aria-label="Toggle wishlist">
            <i class="fa-${inWishlist ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>
      </div>
    `;

    content.querySelectorAll('.size-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.size-opt').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSize = parseInt(btn.dataset.size, 10);
      });
    });

    content.querySelector('#modalAddCart').addEventListener('click', () => {
      addToCart(product.id, selectedSize);
    });
    content.querySelector('#modalWishlistBtn').addEventListener('click', (e) => {
      toggleWishlist(product.id);
      const active = wishlist.includes(product.id);
      e.currentTarget.classList.toggle('active', active);
      e.currentTarget.innerHTML = `<i class="fa-${active ? 'solid' : 'regular'} fa-heart"></i>`;
    });

    modal.classList.add('open');
    overlay.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    document.getElementById('productModal').classList.remove('open');
    document.getElementById('modalOverlay').classList.remove('open');
    document.getElementById('productModal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ========================================================================
     MODALS (Product + Video) — shared open/close wiring
     ======================================================================== */
  function initModals() {
    document.getElementById('modalClose').addEventListener('click', closeProductModal);
    document.getElementById('modalOverlay').addEventListener('click', closeProductModal);

    const videoModal = document.getElementById('videoModal');
    const videoOverlay = document.getElementById('videoModalOverlay');
    const playBtn = document.getElementById('playVideoBtn');
    const videoClose = document.getElementById('videoModalClose');

    function openVideo() {
      videoModal.classList.add('open');
      videoOverlay.classList.add('open');
      videoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeVideo() {
      videoModal.classList.remove('open');
      videoOverlay.classList.remove('open');
      videoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    playBtn.addEventListener('click', openVideo);
    videoClose.addEventListener('click', closeVideo);
    videoOverlay.addEventListener('click', closeVideo);

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (document.getElementById('productModal').classList.contains('open')) closeProductModal();
      if (videoModal.classList.contains('open')) closeVideo();
    });
  }

  /* ========================================================================
     DRAWERS (Cart / Wishlist)
     ======================================================================== */
  function initDrawers() {
    const overlay = document.getElementById('drawerOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const wishlistDrawer = document.getElementById('wishlistDrawer');

    function openDrawer(drawer) {
      closeAllDrawers();
      drawer.classList.add('open');
      overlay.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeAllDrawers() {
      [cartDrawer, wishlistDrawer].forEach((d) => {
        d.classList.remove('open');
        d.setAttribute('aria-hidden', 'true');
      });
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.getElementById('cartToggle').addEventListener('click', () => openDrawer(cartDrawer));
    document.getElementById('cartClose').addEventListener('click', closeAllDrawers);

    document.getElementById('wishlistToggle').addEventListener('click', () => openDrawer(wishlistDrawer));
    document.getElementById('wishlistClose').addEventListener('click', closeAllDrawers);

    document.querySelectorAll('[data-open-wishlist]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer(wishlistDrawer);
      });
    });

    overlay.addEventListener('click', closeAllDrawers);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDrawers();
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your bag is empty', 'fa-solid fa-triangle-exclamation', 'error');
        return;
      }
      showToast('This is a demo — checkout is not wired to a payment processor.', 'fa-solid fa-circle-info');
    });
  }

  /* ========================================================================
     FORMS: Newsletter + Contact — validation & toasts
     ======================================================================== */
  function initForms() {
    // Main newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterError = document.getElementById('newsletterError');

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!isValidEmail(newsletterEmail.value)) {
        newsletterError.textContent = 'Please enter a valid email address.';
        newsletterEmail.focus();
        return;
      }
      newsletterError.textContent = '';
      showToast('You\'re on the list — welcome to NOIRE.', 'fa-solid fa-envelope-circle-check', 'success');
      newsletterForm.reset();
    });

    // Footer newsletter (simpler, same validation)
    const footerForm = document.getElementById('footerNewsletterForm');
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = footerForm.querySelector('input');
      if (!isValidEmail(input.value)) {
        showToast('Please enter a valid email address.', 'fa-solid fa-triangle-exclamation', 'error');
        input.focus();
        return;
      }
      showToast('Subscribed — check your inbox soon.', 'fa-solid fa-envelope-circle-check', 'success');
      footerForm.reset();
    });

    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = [
        { id: 'contactName', validate: (v) => v.trim().length >= 2, msg: 'Please enter your full name.' },
        { id: 'contactEmail', validate: isValidEmail, msg: 'Please enter a valid email address.' },
        { id: 'contactSubject', validate: (v) => v.trim().length >= 3, msg: 'Please enter a subject.' },
        { id: 'contactMessage', validate: (v) => v.trim().length >= 10, msg: 'Message must be at least 10 characters.' }
      ];

      let isValid = true;
      fields.forEach(({ id, validate, msg }) => {
        const input = document.getElementById(id);
        const errorEl = contactForm.querySelector(`[data-error-for="${id}"]`);
        const field = input.closest('.form-field');
        if (!validate(input.value)) {
          errorEl.textContent = msg;
          field.classList.add('error');
          isValid = false;
        } else {
          errorEl.textContent = '';
          field.classList.remove('error');
        }
      });

      if (!isValid) {
        showToast('Please fix the highlighted fields.', 'fa-solid fa-triangle-exclamation', 'error');
        return;
      }

      showToast('Message sent — our concierge team will reply within one business day.', 'fa-solid fa-paper-plane', 'success');
      contactForm.reset();
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  /* ========================================================================
     BACK TO TOP
     ======================================================================== */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     TOAST NOTIFICATIONS
     ======================================================================== */
  function showToast(message, icon = 'fa-solid fa-circle-check', type = 'default') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `<i class="${icon}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hide');
      toast.addEventListener('animationend', () => toast.remove());
    }, 3200);
  }

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function initFooterYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
  }

})();
