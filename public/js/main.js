/**
 * INNOVIX GLOBAL - Architectural Hardware
 * Main JavaScript Module - Premium 2026 Edition
 */

// State
let allProducts = [];
let currentCategory = 'all';
let searchQuery = '';

// DOM Elements
const productGrid = document.getElementById('productGrid');
const materialsGrid = document.getElementById('materialsGrid');
const categoryTabs = document.querySelectorAll('.category-tab');
const searchInput = document.getElementById('searchInput');
const contactForm = document.getElementById('contactForm');
const formNotification = document.getElementById('formNotification');
const dealerForm = document.getElementById('dealerForm');
const dealerNotification = document.getElementById('dealerNotification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const header = document.querySelector('.header');

// Contact Persons
const CONTACT_PERSONS = [
  { name: 'Dholariya Sneh', role: 'Key Accounts & Sales', phone: '+91 91061 84146', waNumber: '919106184146' },
  { name: 'Ramani Prem', role: 'Business Operations', phone: '+91 82382 82481', waNumber: '918238282481' }
];

// Materials & Finishes Data - using product images as representatives
const MATERIALS = [
  {
    id: 'stainless-steel',
    name: 'Stainless Steel',
    description: 'Marine-grade 316 and 304 stainless steel for superior corrosion resistance and modern aesthetics.',
    icon: 'ri-shield-line',
    image: '/images/IGM-003.jpg',
    products: ['IGPH-214', 'IGPH-216', 'IGM-003', 'IGM-006', 'IGM-007', 'IGM-011', 'IGM-014', 'IGM-017', 'IGM-020']
  },
  {
    id: 'brass',
    name: 'Solid Brass',
    description: 'Premium brass construction with exceptional durability and timeless appeal for luxury entrances.',
    icon: 'ri-gem-line',
    image: '/images/IGPH-211.jpg',
    products: ['IGPH-211', 'IGPH-212', 'IGPH-213', 'IGPH-215', 'IGPH-217', 'IGPH-219', 'IGPH-220', 'IGPH-221', 'IGPH-222', 'IGPH-331', 'IGPH-332', 'IGPH-333', 'IGPH-334', 'IGPH-335', 'IGPH-336', 'IGPH-337', 'IGM-001', 'IGM-002', 'IGM-004', 'IGM-005', 'IGM-008', 'IGM-009', 'IGM-010', 'IGM-012', 'IGM-013', 'IGM-015', 'IGM-016', 'IGM-018', 'IGM-019', 'IGM-021', 'IGM-022']
  },
  {
    id: 'pvd-gold',
    name: 'PVD Gold',
    description: 'Physical Vapor Deposition gold finish with exceptional durability, scratch resistance, and lasting brilliance.',
    icon: 'ri-sun-line',
    image: '/images/IGPH-211.jpg',
    products: ['IGPH-211', 'IGPH-212', 'IGPH-213', 'IGPH-214', 'IGPH-215', 'IGPH-216', 'IGPH-217', 'IGPH-218', 'IGPH-219', 'IGPH-220', 'IGPH-221', 'IGPH-222', 'IGPH-331', 'IGPH-332', 'IGPH-332', 'IGPH-334', 'IGPH-335', 'IGPH-336', 'IGPH-337', 'IGM-001', 'IGM-002', 'IGM-003', 'IGM-004', 'IGM-005', 'IGM-006', 'IGM-007', 'IGM-008', 'IGM-009', 'IGM-010', 'IGM-011', 'IGM-012', 'IGM-013', 'IGM-014', 'IGM-015', 'IGM-016', 'IGM-017', 'IGM-018', 'IGM-019', 'IGM-020', 'IGM-021', 'IGM-022']
  },
  {
    id: 'pvd-rose-gold',
    name: 'PVD Rose Gold',
    description: 'Contemporary rose gold PVD finish with warm copper tones for sophisticated modern spaces.',
    icon: 'ri-heart-line',
    image: '/images/IGPH-212.jpg',
    products: ['IGPH-212', 'IGPH-213', 'IGPH-214', 'IGPH-217', 'IGM-003', 'IGM-008', 'IGM-018', 'IGM-022']
  },
  {
    id: 'antique-bronze',
    name: 'Antique Bronze',
    description: 'Rich antique bronze with hand-rubbed patina for heritage and traditional architectural styles.',
    icon: 'ri-time-line',
    image: '/images/IGPH-211.jpg',
    products: ['IGPH-211', 'IGPH-212', 'IGPH-213', 'IGPH-215', 'IGPH-217', 'IGPH-219', 'IGPH-221', 'IGPH-331', 'IGPH-332', 'IGPH-333', 'IGPH-334', 'IGPH-337', 'IGM-001', 'IGM-002', 'IGM-004', 'IGM-005', 'IGM-008', 'IGM-009', 'IGM-010', 'IGM-012', 'IGM-013', 'IGM-015', 'IGM-016', 'IGM-018', 'IGM-019', 'IGM-021', 'IGM-022']
  },
  {
    id: 'pvd-bronze',
    name: 'PVD Bronze',
    description: 'Deep bronze PVD coating with exceptional wear resistance for high-traffic applications.',
    icon: 'ri-award-line',
    image: '/images/IGPH-214.jpg',
    products: ['IGPH-214', 'IGPH-216', 'IGPH-218', 'IGPH-222', 'IGPH-336', 'IGM-011', 'IGM-014', 'IGM-017', 'IGM-020']
  },
  {
    id: 'black-finish',
    name: 'Matte Black',
    description: 'Sophisticated matte black finish with soft-touch texture for bold contemporary statements.',
    icon: 'ri-moon-line',
    image: '/images/IGPH-212.jpg',
    products: ['IGPH-212', 'IGPH-213', 'IGPH-214', 'IGPH-216', 'IGPH-218', 'IGPH-220', 'IGPH-222', 'IGPH-335', 'IGPH-336', 'IGPH-337', 'IGM-003', 'IGM-006', 'IGM-007', 'IGM-011', 'IGM-014', 'IGM-015', 'IGM-017', 'IGM-020']
  },
  {
    id: 'satin-nickel',
    name: 'Satin Nickel',
    description: 'Classic satin nickel with subtle brushed texture for understated elegance across all styles.',
    icon: 'ri-flashlight-line',
    image: '/images/IGPH-211.jpg',
    products: ['IGPH-211', 'IGPH-212', 'IGPH-215', 'IGPH-218', 'IGPH-219', 'IGPH-220', 'IGPH-221', 'IGPH-332', 'IGM-002', 'IGM-005', 'IGM-009', 'IGM-013', 'IGM-016', 'IGM-019', 'IGM-021']
  }
];

async function init() {
  console.log("init called");
  console.log("materialsGrid:", materialsGrid);
  highlightActivePage();
  setupEventListeners();
  setupScrollAnimations();
  setupAnimatedCounters();
  setupHeaderScroll();
  checkUrlQueryParams();
  
  if (productGrid) {
    await fetchProducts();
  }
  
  if (materialsGrid) {
    renderMaterials();
  }
}

// Scroll Animations
function setupScrollAnimations() {
  const targets = document.querySelectorAll('.reveal, .reveal-small');
  if (targets.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  targets.forEach(el => revealObserver.observe(el));
}

// Animated Counters
function setupAnimatedCounters() {
  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length === 0) return;

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.innerText;
        const targetNum = parseInt(text.replace(/[^0-9]/g, ''));
        if (!isNaN(targetNum) && targetNum > 0) {
          animateNumber(el, 0, targetNum, 2000, text);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statValues.forEach(stat => counterObserver.observe(stat));
}

function animateNumber(element, start, end, duration, originalText) {
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);

    if (originalText.includes('+')) {
      element.innerText = current.toLocaleString() + '+';
    } else if (originalText.includes('%')) {
      element.innerText = current + '%';
    } else if (originalText.includes(',')) {
      element.innerText = current.toLocaleString();
    } else {
      element.innerText = current.toLocaleString();
    }

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      element.innerText = originalText;
    }
  }

  window.requestAnimationFrame(step);
}

// Header Scroll Effect
function setupHeaderScroll() {
  if (!header) return;
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// Highlight Active Page
function highlightActivePage() {
  let rawPath = window.location.pathname.toLowerCase();
  let currentFileName = rawPath.split('/').pop() || 'index.html';
  if (currentFileName === '' || rawPath === '/') {
    currentFileName = 'index.html';
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    let linkFileName = href.split('/').pop() || 'index.html';
    if (linkFileName === '' || href === '/') {
      linkFileName = 'index.html';
    }

    const currentClean = currentFileName.replace('.html', '');
    const linkClean = linkFileName.replace('.html', '');

    if (currentClean === linkClean) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Mobile menu links
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    let linkFileName = href.split('/').pop() || 'index.html';
    if (linkFileName === '' || href === '/') {
      linkFileName = 'index.html';
    }

    const currentClean = currentFileName.replace('.html', '');
    const linkClean = linkFileName.replace('.html', '');

    if (currentClean === linkClean) {
      link.style.background = 'rgba(197, 161, 90, 0.1)';
      link.style.color = '#C5A15A';
    }
  });
}

// URL Query Params
function checkUrlQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  if (catParam && categoryTabs.length > 0) {
    currentCategory = catParam;
    categoryTabs.forEach(tab => {
      if (tab.dataset.category === catParam) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }
}

// Render Materials & Finishes
function renderMaterials() {
  console.log("renderMaterials called");
  console.log("materialsGrid:", materialsGrid);
  console.log("MATERIALS length:", MATERIALS.length);
  
  if (!materialsGrid) {
    console.error("materialsGrid not found!");
    return;
  }

  const html = MATERIALS.map((material, idx) => `
    <article class="material-card reveal" style="transition-delay: ${Math.min(idx * 0.06, 0.4)}s;" data-material="${material.id}">
      <div class="material-image-wrapper">
        <img src="${material.image}" alt="${material.name} Finish" class="material-image" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="material-image-fallback" style="display: none;">
          <i class="${material.icon}" style="font-size: 3rem; color: var(--color-champagne);"></i>
        </div>
      </div>
      <div class="material-content">
        <div class="material-icon" aria-hidden="true">
          <i class="${material.icon}"></i>
        </div>
        <h3 class="material-name">${material.name}</h3>
        <p class="material-description">${material.description}</p>
        <div class="material-stats">
          <span class="material-product-count">${material.products.length} Products</span>
          <a href="products.html?finish=${material.id}" class="material-link">View Products <i class="ri-arrow-right-line" aria-hidden="true"></i></a>
        </div>
      </div>
    </article>
  `).join('');

  console.log("Generated HTML length:", html.length);
  materialsGrid.innerHTML = html;

  // Re-observe for scroll animations
  const newReveals = materialsGrid.querySelectorAll('.reveal');
  console.log("Found reveal elements:", newReveals.length);
  newReveals.forEach(el => {
    el.classList.add('active');
  });
  
  console.log("renderMaterials completed");
}

// Fetch Products
async function fetchProducts() {
  try {
    const response = await fetch('/api/products');
    const data = await response.json();
    allProducts = data.products || [];

    // Update tab counts
    const allTab = document.querySelector('.category-tab[data-category="all"]');
    const mortiseTab = document.querySelector('.category-tab[data-category="mortise"]');
    const pullTab = document.querySelector('.category-tab[data-category="pull"]');
    if (allTab) allTab.innerHTML = `<i class="ri-apps-2-line"></i> All Products (${allProducts.length})`;
    if (mortiseTab) {
      const mortiseCount = allProducts.filter(p => p.category === 'mortise').length;
      mortiseTab.innerHTML = `<i class="ri-door-open-line"></i> Mortise Handles (${mortiseCount})`;
    }
    if (pullTab) {
      const pullCount = allProducts.filter(p => p.category === 'pull').length;
      pullTab.innerHTML = `<i class="ri-drag-move-fill"></i> Main Door Handles (${pullCount})`;
    }

    filterAndRenderProducts();
  } catch (error) {
    console.error('Failed to fetch products catalog:', error);
    if (productGrid) {
      productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);" class="reveal active">
          <i class="ri-error-warning-line" style="font-size: 2rem; color: #EF4444;"></i>
          <p style="margin-top: 12px;">Unable to load catalog products. Please try refreshing.</p>
        </div>
      `;
    }
  }
}

// Filter & Render Products
function filterAndRenderProducts() {
  if (!productGrid) return;

  let filtered = allProducts;

  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.modelCode.toLowerCase().includes(searchQuery) ||
      p.material.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery)
    );
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle);" class="reveal active">
        <i class="ri-search-line" style="font-size: 3rem; color: var(--color-champagne);"></i>
        <h3 style="margin-top: 16px; font-size: 1.4rem; color: var(--color-white);">No Products Found</h3>
        <p style="color: var(--color-silver-muted); margin-top: 8px;">Try adjusting your category filter or search terms.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map((product, idx) => `
    <article class="product-card reveal" style="transition-delay: ${Math.min(idx * 0.04, 0.3)}s;">
      <a href="product-detail.html?id=${product.id}" class="product-card-link">
        <div class="product-card-image-wrapper">
          <img src="${product.image}" alt="${product.name}" class="product-card-image" loading="lazy">
          <div class="product-card-badges">
            <span class="badge badge-primary">${product.categoryName}</span>
          </div>
        </div>
        <div class="product-card-overlay">
          <div class="product-card-overlay-content">
            <span class="product-card-category">${product.categoryName}</span>
            <h3 class="product-card-code">${product.modelCode}</h3>
            <p class="product-card-material">${product.material}</p>
          </div>
        </div>
      </a>
      <div class="product-card-content">
        <div class="product-card-finishes">
          ${product.finishes.slice(0, 3).map(f => `<span class="finish-tag">${f}</span>`).join('')}
          ${product.finishes.length > 3 ? `<span class="finish-tag more">+${product.finishes.length - 3} more</span>` : ''}
        </div>
        <div class="product-card-footer">
          <div class="product-card-specs">
            <span><i class="ri-ruler-line"></i> ${product.sizes.length} size${product.sizes.length !== 1 ? 's' : ''}</span>
            <span><i class="ri-palette-line"></i> ${product.finishes.length} finish${product.finishes.length !== 1 ? 'es' : ''}</span>
          </div>
          <span class="product-card-action">View Details <i class="ri-arrow-right-line" aria-hidden="true"></i></span>
        </div>
      </div>
    </article>
  `).join('');

  // Re-observe new elements for scroll animations
  const newReveals = productGrid.querySelectorAll('.reveal');
  newReveals.forEach(el => {
    el.classList.add('active');
  });
}

// Form Submission Handler
async function handleFormSubmit(e, endpoint, formElem, notificationElem) {
  e.preventDefault();
  const formData = new FormData(formElem);
  const payload = Object.fromEntries(formData.entries());

  if (notificationElem) {
    notificationElem.style.display = 'block';
    notificationElem.innerHTML = '<span style="color: var(--color-champagne);"><i class="ri-loader-4-line" style="animation: spin 1s linear infinite;"></i> Submitting details...</span>';
  }

  const submitBtn = formElem.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const res = await response.json();

    if (response.ok && res.success) {
      if (notificationElem) {
        notificationElem.innerHTML = `<span style="color: #22c55e;"><i class="ri-checkbox-circle-line"></i> ${res.message}</span>`;
      }
      formElem.reset();
    } else {
      throw new Error(res.error || 'Failed to submit form');
    }
  } catch (err) {
    if (notificationElem) {
      notificationElem.innerHTML = `<span style="color: #EF4444;"><i class="ri-error-warning-line"></i> ${err.message}</span>`;
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

// Toast Notification System
window.showToast = function(message, type = 'info') {
  const container = document.getElementById('toastContainer') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = {
    success: '<i class="ri-checkbox-circle-line toast-icon"></i>',
    error: '<i class="ri-error-warning-line toast-icon"></i>',
    warning: '<i class="ri-alert-line toast-icon"></i>',
    info: '<i class="ri-information-line toast-icon"></i>'
  };

  toast.innerHTML = `
    ${icons[type] || icons.info}
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()"><i class="ri-close-line"></i></button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
};

function createToastContainer() {
  const container = document.createElement('div');
  container.id = 'toastContainer';
  container.className = 'toast-container';
  document.body.appendChild(container);
  return container;
}

// Event Listeners
function setupEventListeners() {
  // Mobile Menu Toggle
  if (mobileMenuBtn && mobileMenuOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (mobileMenuClose && mobileMenuOverlay) {
    mobileMenuClose.addEventListener('click', () => {
      mobileMenuOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', (e) => {
      if (e.target === mobileMenuOverlay) {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Mobile nav links
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenuOverlay) {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  });

  // Category Tabs
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category || 'all';
      filterAndRenderProducts();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterAndRenderProducts();
    });
  }

  // Forms
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => handleFormSubmit(e, '/api/contact', contactForm, formNotification));
  }
  if (dealerForm) {
    dealerForm.addEventListener('submit', (e) => handleFormSubmit(e, '/api/dealership', dealerForm, dealerNotification));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Spin animation for loader
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .spin { animation: spin 1s linear infinite; }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
