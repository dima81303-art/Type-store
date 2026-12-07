// TYPE SHOP — безопасный запуск в Telegram WebView + контакты на @mediummi
const SHOP = { ...SHOP_CONFIG, products: typeof PRODUCTS !== 'undefined' ? PRODUCTS : [] };

const $ = selector => document.querySelector(selector);
let activeProduct = null;
let activeImage = 0;
let currentFilter = 'all';
let lastFocusedElement = null;

// Безопасная быстрорастворимая заставка (не застревает)
function initIntro() {
  const intro = document.getElementById('brandIntro');
  if (!intro) return;
  setTimeout(() => {
    intro.classList.add('is-hidden');
    setTimeout(() => intro.remove(), 350);
  }, 1100);
}

function buildTelegramOrderUrl(product = null) {
  const baseUrl = (SHOP.telegram || 'https://t.me/mediummi').trim();
  const message = product?.name
    ? `Здравствуйте! Хочу оформить заказ на модель: ${product.name}`
    : 'Здравствуйте! Хочу оформить заказ в TYPE SHOP.';
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}text=${encodeURIComponent(message)}`;
}

function openContactModal(product = null) {
  const modal = $('#contactModal');
  const linkEl = $('#openTelegramOrderLink');
  const modelTextEl = $('#contactModalModel');
  const statusEl = $('#copyStatusText');

  const orderUrl = buildTelegramOrderUrl(product);

  if (!modal || !linkEl) {
    if (window.Telegram?.WebApp?.openTelegramLink) {
      Telegram.WebApp.openTelegramLink(orderUrl);
    } else {
      window.open(orderUrl, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  linkEl.href = orderUrl;
  lastFocusedElement = document.activeElement;

  if (modelTextEl) {
    modelTextEl.textContent = product?.name
      ? `Выбрана модель: ${product.name}. Нажмите ниже, чтобы написать @mediummi.`
      : 'Напишите в личные сообщения @mediummi — уточним наличие, цену и поможем оформить заказ.';
  }

  if (statusEl) {
    statusEl.textContent = 'Ссылка откроет личный диалог с готовым сообщением по заказу.';
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#closeContactModal')?.focus();
}

function closeContactModal() {
  const modal = $('#contactModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!$('#modal')?.classList.contains('open')) {
    document.body.style.overflow = '';
  }
  if (lastFocusedElement?.focus) lastFocusedElement.focus();
}

function contact(product = null) {
  openContactModal(product);
}

function formatPrice(product) {
  if (product.price === null || product.price === undefined || product.price === '') return 'Цена по запросу';
  const currency = product.currency || SHOP.currency || '₸';
  const price = `${Number(product.price).toLocaleString('ru-RU')} ${currency}`;
  if (product.discount > 0 && product.oldPrice) {
    return `<span style="text-decoration:line-through;color:#92978c;font-weight:500">${Number(product.oldPrice).toLocaleString('ru-RU')} ${currency}</span> <strong>${price}</strong>`;
  }
  return price;
}

function renderProducts() {
  const grid = $('#productGrid');
  if (!grid) return;
  const products = SHOP.products
    .filter(p => p.active !== false && (currentFilter === 'all' || p.category === currentFilter))
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));

  if ($('#count')) $('#count').textContent = `${String(products.length).padStart(2, '0')} МОДЕЛИ`;
  grid.innerHTML = products.map(p => `
    <article class="product-card product-${p.id}">
      <button class="card-image" data-open="${p.id}" type="button" aria-label="Открыть ${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" decoding="async">
        <span class="badge">${p.badge}</span>
      </button>
      <div class="card-body">
        <div class="card-meta"><span>${p.tag}</span><span>TYPE / 0${SHOP.products.indexOf(p) + 1}</span></div>
        <h3>${p.name}</h3><p>${p.subtitle}</p>
        <div class="card-tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <div class="card-foot"><span class="price">${formatPrice(p)}</span>
        <button class="details-btn" data-open="${p.id}" type="button">Подробнее <span>↗</span></button></div>
      </div>
    </article>`).join('');

  document.querySelectorAll('[data-open]').forEach(button => {
    button.addEventListener('click', () => openProduct(button.dataset.open));
  });
}

function openProduct(id) {
  activeProduct = SHOP.products.find(p => p.id === id);
  if (!activeProduct) return;
  lastFocusedElement = document.activeElement;
  activeImage = 0;
  if ($('#modalTag')) $('#modalTag').textContent = activeProduct.tag;
  if ($('#modalTitle')) $('#modalTitle').textContent = activeProduct.name;
  if ($('#modalDescription')) $('#modalDescription').textContent = activeProduct.description;
  if ($('#modalPrice')) {
    $('#modalPrice').textContent = activeProduct.price === null || activeProduct.price === undefined || activeProduct.price === ''
      ? 'Цена по запросу'
      : `${Number(activeProduct.price).toLocaleString('ru-RU')} ${activeProduct.currency || SHOP.currency || '₸'}`;
  }
  if ($('#modalStatus')) $('#modalStatus').textContent = activeProduct.status;
  if ($('#modalAvailability')) $('#modalAvailability').textContent = activeProduct.availability || activeProduct.status;
  if ($('#modalShipping')) $('#modalShipping').textContent = activeProduct.shipping;

  renderGallery();
  $('#modal')?.classList.add('open');
  $('#modal')?.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#closeModal')?.focus();
}

function renderGallery() {
  const product = activeProduct;
  if (!product) return;
  if ($('#modalImage')) {
    $('#modalImage').src = product.images[activeImage];
    $('#modalImage').alt = `${product.name}, фото ${activeImage + 1}`;
  }
  if ($('#galleryCounter')) {
    $('#galleryCounter').textContent = `${String(activeImage + 1).padStart(2, '0')} / ${String(product.images.length).padStart(2, '0')}`;
  }
  if ($('#thumbs')) {
    $('#thumbs').innerHTML = product.images.map((src, index) => `
      <button class="${index === activeImage ? 'active' : ''}" data-thumb="${index}" type="button" aria-label="Фото ${index + 1}">
        <img src="${src}" alt="" loading="lazy">
      </button>`).join('');
    document.querySelectorAll('[data-thumb]').forEach(button => button.addEventListener('click', () => {
      activeImage = Number(button.dataset.thumb);
      renderGallery();
    }));
  }
  const hasSeveral = product.images.length > 1;
  document.querySelectorAll('.gallery-arrow').forEach(button => button.style.display = hasSeveral ? '' : 'none');
  if ($('#thumbs')) $('#thumbs').style.display = hasSeveral ? 'flex' : 'none';
  if ($('.gallery-hint')) $('.gallery-hint').style.display = hasSeveral ? 'block' : 'none';
}

function stepImage(delta) {
  if (!activeProduct || activeProduct.images.length < 2) return;
  activeImage = (activeImage + delta + activeProduct.images.length) % activeProduct.images.length;
  renderGallery();
}

function closeModal() {
  $('#modal')?.classList.remove('open');
  $('#modal')?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement?.focus) lastFocusedElement.focus();
}

// Привязка событий
document.addEventListener('DOMContentLoaded', () => {
  initIntro();
  renderProducts();

  document.querySelectorAll('.collection-chip').forEach(button => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll('.collection-chip').forEach(item => {
      item.classList.toggle('active', item === button);
    });
    renderProducts();
  }));

  $('#goCatalog')?.addEventListener('click', () => $('#catalog')?.scrollIntoView({ behavior: 'smooth' }));

  ['#contactTop', '#contactBottom', '#contactNav', '#modalContact'].forEach(selector => {
    $(selector)?.addEventListener('click', () => contact(activeProduct));
  });

  $('#closeModal')?.addEventListener('click', closeModal);
  $('#closeContactModal')?.addEventListener('click', closeContactModal);
  $('#contactModal')?.addEventListener('click', event => {
    if (event.target === $('#contactModal')) closeContactModal();
  });

  $('#openTelegramOrderLink')?.addEventListener('click', event => {
    const href = event.currentTarget.href;
    if (window.Telegram?.WebApp?.openTelegramLink) {
      event.preventDefault();
      Telegram.WebApp.openTelegramLink(href);
    }
  });

  $('#copyTelegramLinkBtn')?.addEventListener('click', async () => {
    const linkToCopy = (SHOP.telegram || 'https://t.me/mediummi').trim();
    const statusEl = $('#copyStatusText');
    try {
      await navigator.clipboard.writeText(linkToCopy);
      if (statusEl) statusEl.textContent = `Скопировано: ${linkToCopy}`;
    } catch (_) {
      if (statusEl) statusEl.textContent = `Ссылка: ${linkToCopy}`;
    }
  });

  $('#prevImage')?.addEventListener('click', () => stepImage(-1));
  $('#nextImage')?.addEventListener('click', () => stepImage(1));
  $('#modal')?.addEventListener('click', event => { if (event.target === $('#modal')) closeModal(); });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if ($('#contactModal')?.classList.contains('open')) closeContactModal();
      else if ($('#modal')?.classList.contains('open')) closeModal();
    }
    if (event.key === 'ArrowRight') stepImage(1);
    if (event.key === 'ArrowLeft') stepImage(-1);
  });

  // Инициализация WebApp Telegram
  if (window.Telegram?.WebApp) {
    try {
      Telegram.WebApp.ready();
      Telegram.WebApp.expand();
      Telegram.WebApp.setHeaderColor('#fafbf8');
      Telegram.WebApp.setBackgroundColor('#fafbf8');
    } catch (_) {}
  }
});
