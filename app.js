(() => {
  const hideIntro = () => {
    const intro = document.getElementById('brandIntro');
    if (!intro) return;
    intro.classList.add('is-hidden');
    setTimeout(() => intro.remove(), 400);
  };
  setTimeout(hideIntro, 1100);
  window.addEventListener('load', () => setTimeout(hideIntro, 600));
})();
const FALLBACK_PRODUCTS = [
  {
    id: 'ny-box',
    name: 'NEW YEAR BOX',
    subtitle: 'Новогодний дроп со скидкой',
    description: 'Лимитированный праздничный комплект от TYPE SHOP. Уточняй детали и наличие напрямую в @mediummi.',
    category: 'box',
    badge: 'СКИДКА -25%',
    price: 24990,
    oldPrice: 33990,
    currency: '₸',
    images: ['assets/coffee-main.png']
  },
  {
    id: 'coffee-fridge',
    name: 'COFFEE EDITION',
    subtitle: 'Тёплое дерево и компактный формат',
    description: 'Стильный объект для комнаты, студии или рабочего стола с акцентной отделкой.',
    category: 'fridge',
    badge: 'NEW YEAR SALE',
    price: 39990,
    oldPrice: 49990,
    currency: '₸',
    images: ['assets/coffee-main.png']
  },
  {
    id: 'classic-edition',
    name: 'CLASSIC DROP',
    subtitle: 'Чистый дизайн для коллекции',
    description: 'Минималистичная модель в духе линейки TYPE SHOP. Оформление и отправка согласуются лично.',
    category: 'limited',
    badge: 'LIMITED',
    price: 34990,
    oldPrice: 42990,
    currency: '₸',
    images: []
  },
  {
    id: 'monster-pack',
    name: 'MONSTER PACK',
    subtitle: 'К новогоднему столу и полке',
    description: 'Специальная подборка к праздникам. Напиши @mediummi для бронирования.',
    category: 'box',
    badge: 'HOT',
    price: 19990,
    oldPrice: 25990,
    currency: '₸',
    images: []
  }
];

const CFG = typeof SHOP_CONFIG !== 'undefined' ? SHOP_CONFIG : {
  name: 'TYPE SHOP',
  telegram: 'https://t.me/mediummi',
  currency: '₸'
};

const ITEMS = (typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS) && PRODUCTS.length)
  ? PRODUCTS
  : FALLBACK_PRODUCTS;

const $ = sel => document.querySelector(sel);
let currentFilter = 'all';
let currentProduct = null;
let favorites = [];
let cart = [];

try {
  favorites = JSON.parse(localStorage.getItem('typeshop_fav') || '[]');
  cart = JSON.parse(localStorage.getItem('typeshop_cart') || '[]');
} catch (_) {}

function saveState() {
  try {
    localStorage.setItem('typeshop_fav', JSON.stringify(favorites));
    localStorage.setItem('typeshop_cart', JSON.stringify(cart));
  } catch (_) {}
  updateBadges();
}

function updateBadges() {
  if ($('#favCountBadge')) $('#favCountBadge').textContent = String(favorites.length);
  if ($('#cartCountBadge')) $('#cartCountBadge').textContent = String(cart.length);
}

function fmtPrice(val, currency) {
  if (val === null || val === undefined || val === '') return 'По запросу';
  return `${Number(val).toLocaleString('ru-RU')} ${currency || CFG.currency || '₸'}`;
}

function buildTgUrl(product = null) {
  const base = (CFG.telegram || 'https://t.me/mediummi').trim();
  const text = product?.name
    ? `Здравствуйте! Хочу заказать по новогодней скидке: ${product.name}`
    : 'Здравствуйте! Хочу оформить заказ в TYPE SHOP по новогодней акции.';
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}text=${encodeURIComponent(text)}`;
}

function openContactModal(product = null) {
  const url = buildTgUrl(product);
  if ($('#cmTgLink')) $('#cmTgLink').href = url;
  if ($('#cmSubtitle')) {
    $('#cmSubtitle').innerHTML = product?.name
      ? `Модель: <b>${product.name}</b>. Напиши в личку <b>@mediummi</b> для оформления заказа.`
      : 'Напиши напрямую в личку <b>@mediummi</b> — подтвердим новогоднюю скидку и оформим заказ.';
  }
  if ($('#cmStatus')) $('#cmStatus').textContent = 'Ссылка откроет личный чат @mediummi.';
  $('#contactModal')?.classList.add('open');
  $('#contactModal')?.setAttribute('aria-hidden', 'false');
}

function closeContactModal() {
  $('#contactModal')?.classList.remove('open');
  $('#contactModal')?.setAttribute('aria-hidden', 'true');
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx >= 0) favorites.splice(idx, 1);
  else favorites.push(id);
  saveState();
  renderGrid();
  if (currentProduct && currentProduct.id === id) syncProductModalButtons();
}

function addToCart(id) {
  const found = cart.find(x => x.id === id);
  if (found) found.qty += 1;
  else cart.push({ id, qty: 1 });
  saveState();
  renderDrawerTab('cart');
}

function renderGrid() {
  const grid = $('#productGrid');
  if (!grid) return;

  const list = ITEMS.filter(p => p.active !== false && (currentFilter === 'all' || p.category === currentFilter));

  grid.innerHTML = list.map(p => {
    const isFav = favorites.includes(p.id);
    const imgSrc = Array.isArray(p.images) && p.images[0] ? p.images[0] : '';
    const visualHtml = imgSrc
      ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'item-fallback-art',textContent:'TYPE SHOP'}))">`
      : `<div class="item-fallback-art">TYPE SHOP</div>`;

    return `
      <article class="item-card">
        <div class="item-thumb" data-open-id="${p.id}">
          <button class="fav-corner-btn ${isFav ? 'active' : ''}" data-fav-id="${p.id}" type="button" aria-label="Избранное">${isFav ? '♥' : '♡'}</button>
          ${visualHtml}
        </div>
        <h3 class="item-title">${p.name}</h3>
        <p class="item-sub">${p.subtitle || ''}</p>
        <div class="item-price-line">
          <span class="price-new">${fmtPrice(p.price, p.currency)}</span>
          ${p.oldPrice ? `<span class="price-old">${fmtPrice(p.oldPrice, p.currency)}</span>` : ''}
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-id]').forEach(el => {
    el.addEventListener('click', () => openProductModal(el.dataset.openId));
  });

  grid.querySelectorAll('[data-fav-id]').forEach(btn => {
    btn.addEventListener('click', ev => {
      ev.stopPropagation();
      toggleFavorite(btn.dataset.favId);
    });
  });
}

function syncProductModalButtons() {
  if (!currentProduct || !$('#pmToggleFav')) return;
  const isFav = favorites.includes(currentProduct.id);
  $('#pmToggleFav').textContent = isFav ? 'В избранном ♥' : 'В избранное ♡';
}

function openProductModal(id) {
  const p = ITEMS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;

  if ($('#pmBadge')) $('#pmBadge').textContent = p.badge || 'НОВОГОДНИЙ ДРОП';
  if ($('#pmTitle')) $('#pmTitle').textContent = p.name;
  if ($('#pmDesc')) $('#pmDesc').textContent = p.description || p.subtitle || '';
  if ($('#pmPrice')) $('#pmPrice').textContent = fmtPrice(p.price, p.currency);
  if ($('#pmOldPrice')) {
    $('#pmOldPrice').textContent = p.oldPrice ? fmtPrice(p.oldPrice, p.currency) : '';
  }

  if ($('#pmVisual')) {
    const imgSrc = Array.isArray(p.images) && p.images[0] ? p.images[0] : '';
    $('#pmVisual').innerHTML = imgSrc
      ? `<img src="${imgSrc}" alt="${p.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'item-fallback-art',textContent:'TYPE SHOP'}))">`
      : `<div class="item-fallback-art">TYPE SHOP</div>`;
  }

  syncProductModalButtons();
  $('#productModal')?.classList.add('open');
  $('#productModal')?.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  $('#productModal')?.classList.remove('open');
  $('#productModal')?.setAttribute('aria-hidden', 'true');
  currentProduct = null;
}

function openDrawer(initialTab = null) {
  $('#menuDrawer')?.classList.add('open');
  $('#menuDrawer')?.setAttribute('aria-hidden', 'false');
  $('#openMenuBtn')?.setAttribute('aria-expanded', 'true');
  if (initialTab) renderDrawerTab(initialTab);
}

function closeDrawer() {
  $('#menuDrawer')?.classList.remove('open');
  $('#menuDrawer')?.setAttribute('aria-hidden', 'true');
  $('#openMenuBtn')?.setAttribute('aria-expanded', 'false');
}

function renderDrawerTab(tab) {
  ['#drawerFavoritesBtn', '#drawerCartBtn', '#drawerContactsBtn'].forEach(sel => $(sel)?.classList.remove('active'));
  const box = $('#drawerSectionContent');
  if (!box) return;

  if (tab === 'favorites') {
    $('#drawerFavoritesBtn')?.classList.add('active');
    const favItems = ITEMS.filter(p => favorites.includes(p.id));
    if (!favItems.length) {
      box.innerHTML = `<p class="drawer-hint">В избранном пока пусто. Нажми сердечко на карточке товара.</p>`;
      return;
    }
    box.innerHTML = favItems.map(p => `
      <div class="drawer-list-card">
        <div><b>${p.name}</b><small>${fmtPrice(p.price, p.currency)}</small></div>
        <button class="drawer-mini-btn" data-drawer-open="${p.id}" type="button">Открыть</button>
      </div>
    `).join('');
    box.querySelectorAll('[data-drawer-open]').forEach(b => b.addEventListener('click', () => {
      closeDrawer();
      openProductModal(b.dataset.drawerOpen);
    }));
  } else if (tab === 'cart') {
    $('#drawerCartBtn')?.classList.add('active');
    if (!cart.length) {
      box.innerHTML = `<p class="drawer-hint">Корзина пуста. Добавь позицию из каталога.</p>`;
      return;
    }
    const rows = cart.map(entry => {
      const p = ITEMS.find(x => x.id === entry.id);
      if (!p) return '';
      return `
        <div class="drawer-list-card">
          <div><b>${p.name} × ${entry.qty}</b><small>${fmtPrice(p.price, p.currency)}</small></div>
          <button class="drawer-mini-btn" data-remove-cart="${p.id}" type="button">Убрать</button>
        </div>
      `;
    }).join('');
    box.innerHTML = `${rows}<a class="btn-red btn-link" href="${buildTgUrl()}" target="_blank" rel="noopener noreferrer">Оформить в @mediummi ↗</a>`;
    box.querySelectorAll('[data-remove-cart]').forEach(b => b.addEventListener('click', () => {
      cart = cart.filter(x => x.id !== b.dataset.removeCart);
      saveState();
      renderDrawerTab('cart');
    }));
  } else if (tab === 'contacts') {
    $('#drawerContactsBtn')?.classList.add('active');
    box.innerHTML = `
      <p class="drawer-hint">По всем вопросам и заказам пиши лично <b>@mediummi</b>.</p>
      <a class="btn-red btn-link" href="${buildTgUrl()}" target="_blank" rel="noopener noreferrer">Перейти в @mediummi ↗</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderGrid();

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      currentFilter = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach(x => x.classList.toggle('active', x === pill));
      renderGrid();
    });
  });

  $('#openMenuBtn')?.addEventListener('click', () => openDrawer());
  $('#closeMenuBtn')?.addEventListener('click', closeDrawer);
  $('#menuDrawer')?.addEventListener('click', e => {
    if (e.target === $('#menuDrawer')) closeDrawer();
  });

  $('#drawerFavoritesBtn')?.addEventListener('click', () => renderDrawerTab('favorites'));
  $('#drawerCartBtn')?.addEventListener('click', () => renderDrawerTab('cart'));
  $('#drawerContactsBtn')?.addEventListener('click', () => {
    closeDrawer();
    openContactModal(currentProduct);
  });

  $('#closeProductModal')?.addEventListener('click', closeProductModal);
  $('#productModal')?.addEventListener('click', e => {
    if (e.target === $('#productModal')) closeProductModal();
  });

  $('#pmAddCart')?.addEventListener('click', () => {
    if (!currentProduct) return;
    addToCart(currentProduct.id);
    closeProductModal();
    openDrawer('cart');
  });

  $('#pmToggleFav')?.addEventListener('click', () => {
    if (!currentProduct) return;
    toggleFavorite(currentProduct.id);
  });

  $('#pmOrderNow')?.addEventListener('click', () => {
    const p = currentProduct;
    closeProductModal();
    openContactModal(p);
  });

  $('#closeContactModal')?.addEventListener('click', closeContactModal);
  $('#contactModal')?.addEventListener('click', e => {
    if (e.target === $('#contactModal')) closeContactModal();
  });

  $('#cmCopyLink')?.addEventListener('click', async () => {
    const link = (CFG.telegram || 'https://t.me/mediummi').trim();
    try {
      await navigator.clipboard.writeText(link);
      if ($('#cmStatus')) $('#cmStatus').textContent = `Скопировано: ${link}`;
    } catch (_) {
      if ($('#cmStatus')) $('#cmStatus').textContent = `Ссылка: ${link}`;
    }
  });

  if (window.Telegram?.WebApp) {
    try {
      Telegram.WebApp.ready();
      Telegram.WebApp.expand();
      Telegram.WebApp.setHeaderColor?.('#ffffff');
      Telegram.WebApp.setBackgroundColor?.('#ffffff');
    } catch (_) {}
  }
});
