const FALLBACK_PRODUCTS = [
  {
    id: 'christmas-edition',
    name: 'CHRISTMAS EDITION',
    subtitle: 'Зимняя графика в белом, красном и зелёном цветах.',
    description: 'Новогодний холодильник: виден во вкладке «Всё» и во вкладке «Сезонный». Оформление через @mediummi.',
    categories: ['seasonal'],
    badge: 'СЕЗОННЫЙ',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: ['assets/christmas-main.png', 'assets/coffee-main.png']
  },
  {
    id: 'coffee-edition',
    name: 'COFFEE EDITION',
    subtitle: 'Тёплая древесная отделка и кофейный характер.',
    description: 'Кофейный холодильник: виден во вкладке «Всё» и во вкладке «Лимитка». Оформление через @mediummi.',
    categories: ['limited'],
    badge: 'ЛИМИТКА',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: ['assets/coffee-main.png']
  },
  {
    id: 'classic-edition',
    name: 'CLASSIC EDITION',
    subtitle: 'Чёрный корпус и фирменный акцент.',
    description: 'Классический дизайн в духе линейки TYPE SHOP. Уточняй наличие в @mediummi.',
    categories: ['limited'],
    badge: 'ДИЗАЙН 02',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: []
  },
  {
    id: 'usa-claw-edition',
    name: 'USA CLAW DESIGN',
    subtitle: 'Новый дизайн №4 — звёзды и полосы в когтях.',
    description: 'Новый дизайн №4: американский мотив с чётким силуэтом и контрастом.',
    categories: ['limited'],
    badge: 'НОВЫЙ 04',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: []
  },
  {
    id: 'frost-mint-edition',
    name: 'FROST MINT DESIGN',
    subtitle: 'Новый дизайн №5 — ледяной мятный концепт.',
    description: 'Новый дизайн №5: свежий зимний вариант под интерьер и полку.',
    categories: ['seasonal'],
    badge: 'НОВЫЙ 05',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: []
  },
  {
    id: 'midnight-claw-edition',
    name: 'MIDNIGHT DROP DESIGN',
    subtitle: 'Новый дизайн №6 — ночной лимитированный концепт.',
    description: 'Новый дизайн №6: тёмно-красный акцент к новогоднему релизу.',
    categories: ['limited'],
    badge: 'НОВЫЙ 06',
    price: null,
    oldPrice: null,
    currency: '₸',
    images: []
  }
];

const CFG = typeof SHOP_CONFIG !== 'undefined' ? SHOP_CONFIG : {
  name: 'TYPE SHOP',
  telegram: 'https://t.me/mediummi',
  currency: '₸'
};

function normalizeItems(rawList) {
  const source = Array.isArray(rawList) && rawList.length ? rawList : FALLBACK_PRODUCTS;

  return source.map((item, idx) => {
    const id = String(item.id || `item-${idx + 1}`);
    const name = String(item.name || `ТОВАР ${idx + 1}`);
    const lowerName = name.toLowerCase();

    const cats = new Set();
    if (Array.isArray(item.categories)) {
      item.categories.forEach(c => c && cats.add(String(c)));
    }
    if (item.category) {
      cats.add(String(item.category));
    }

    if (id === 'christmas-edition' || lowerName.includes('christmas')) {
      cats.add('seasonal');
    }

    if (id === 'coffee-edition' || lowerName.includes('coffee')) {
      cats.add('limited');
    }

    return {
      ...item,
      id,
      name,
      categories: Array.from(cats)
    };
  });
}

const ITEMS = normalizeItems(typeof PRODUCTS !== 'undefined' ? PRODUCTS : FALLBACK_PRODUCTS);

function getProductById(id) {
  return ITEMS.find(x => x.id === id) || {
    id,
    name: String(id).toUpperCase(),
    subtitle: '',
    description: '',
    price: null,
    currency: CFG.currency || '₸'
  };
}

function matchesFilter(product, filter) {
  if (filter === 'all') return true;
  if (Array.isArray(product.categories) && product.categories.includes(filter)) return true;
  return product.category === filter;
}

const $ = sel => document.querySelector(sel);
let currentFilter = 'all';
let currentProduct = null;
let favorites = [];
let cart = [];
let currentTheme = 'light';

try {
  const savedFav = JSON.parse(localStorage.getItem('typeshop_fav') || '[]');
  const savedCart = JSON.parse(localStorage.getItem('typeshop_cart') || '[]');
  const savedTheme = localStorage.getItem('typeshop_theme');
  if (Array.isArray(savedFav)) favorites = savedFav.map(String);
  if (Array.isArray(savedCart)) {
    cart = savedCart
      .map(entry => typeof entry === 'string'
        ? { id: entry, name: getProductById(entry).name, qty: 1 }
        : { id: String(entry.id), name: entry.name || getProductById(String(entry.id)).name, qty: Number(entry.qty) || 1 })
      .filter(x => x.id);
  }
  if (savedTheme === 'dark' || savedTheme === 'light') {
    currentTheme = savedTheme;
  }
} catch (_) {}

function syncTelegramTheme(theme) {
  if (!window.Telegram?.WebApp) return;
  const color = theme === 'dark' ? '#0f0f11' : '#ffffff';
  try {
    Telegram.WebApp.setHeaderColor?.(color);
    Telegram.WebApp.setBackgroundColor?.(color);
  } catch (_) {}
}

function applyTheme(theme) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  if ($('#themeStateBadge')) {
    $('#themeStateBadge').textContent = currentTheme === 'dark' ? 'Тёмная' : 'Светлая';
  }
  try {
    localStorage.setItem('typeshop_theme', currentTheme);
  } catch (_) {}
  syncTelegramTheme(currentTheme);
}

function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function startFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const onResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', onResize);

  const colors = ['#ef233c', '#ffffff', '#1d3f8f'];
  const particles = [];

  function createBurst(x, y) {
    const count = 36;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        life: 0.015 + Math.random() * 0.02
      });
    }
  }

  const timers = [
    setTimeout(() => createBurst(width * 0.3, height * 0.35), 400),
    setTimeout(() => createBurst(width * 0.7, height * 0.3), 900),
    setTimeout(() => createBurst(width * 0.5, height * 0.25), 1600),
    setTimeout(() => createBurst(width * 0.25, height * 0.45), 2300),
    setTimeout(() => createBurst(width * 0.75, height * 0.4), 3000)
  ];

  let animId;
  function loop() {
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.life;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    animId = requestAnimationFrame(loop);
  }
  loop();

  return () => {
    timers.forEach(clearTimeout);
    window.removeEventListener('resize', onResize);
    cancelAnimationFrame(animId);
  };
}

function initIntro() {
  const intro = document.getElementById('brandIntro');
  if (!intro) return;
  const stopFireworks = startFireworks();
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1500 : 5000;
  setTimeout(() => {
    intro.classList.add('is-hidden');
    setTimeout(() => {
      intro.remove();
      if (stopFireworks) stopFireworks();
    }, 550);
  }, delay);
}

function saveState() {
  try {
    localStorage.setItem('typeshop_fav', JSON.stringify(favorites));
    localStorage.setItem('typeshop_cart', JSON.stringify(cart));
  } catch (_) {}
  updateBadges();
}

function updateBadges() {
  const totalCartQty = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  if ($('#favCountBadge')) $('#favCountBadge').textContent = String(favorites.length);
  if ($('#cartCountBadge')) $('#cartCountBadge').textContent = String(totalCartQty);
}

function fmtPrice(val, currency) {
  if (val === null || val === undefined || val === '') return 'По запросу';
  return `${Number(val).toLocaleString('ru-RU')} ${currency || CFG.currency || '₸'}`;
}

function buildTgUrl(product = null) {
  const base = (CFG.telegram || 'https://t.me/mediummi').trim();
  let text = 'Здравствуйте! Хочу оформить заказ в TYPE SHOP по новогодней акции.';

  if (product?.name) {
    text = `Здравствуйте! Хочу заказать по новогодней скидке: ${product.name}`;
  } else if (cart.length) {
    const names = cart.map(entry => {
      const p = getProductById(entry.id);
      const title = entry.name || p.name;
      return entry.qty > 1 ? `${title} × ${entry.qty}` : title;
    }).join(', ');
    text = `Здравствуйте! Хочу оформить заказ в TYPE SHOP: ${names}`;
  }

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
  const key = String(id);
  const idx = favorites.indexOf(key);
  if (idx >= 0) favorites.splice(idx, 1);
  else favorites.push(key);
  saveState();
  renderGrid();
  if (currentProduct && String(currentProduct.id) === key) syncProductModalButtons();
  if ($('#drawerFavoritesBtn')?.classList.contains('active')) renderDrawerTab('favorites');
}

function addToCart(id) {
  const key = String(id);
  const product = getProductById(key);
  const found = cart.find(x => String(x.id) === key);
  if (found) {
    found.qty = (Number(found.qty) || 1) + 1;
    found.name = product.name || found.name;
  } else {
    cart.push({ id: key, name: product.name, qty: 1 });
  }
  saveState();
}

function renderGrid() {
  const grid = $('#productGrid');
  if (!grid) return;

  const list = ITEMS.filter(p => p.active !== false && matchesFilter(p, currentFilter));

  grid.innerHTML = list.map(p => {
    const isFav = favorites.includes(String(p.id));
    const imgSrc = Array.isArray(p.images) && p.images[0] ? p.images[0] : '';
    const visualHtml = imgSrc
      ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'item-fallback-art',textContent:'${p.name}'}))">`
      : `<div class="item-fallback-art">${p.name}</div>`;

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
  const isFav = favorites.includes(String(currentProduct.id));
  $('#pmToggleFav').textContent = isFav ? 'В избранном ♥' : 'В избранное ♡';
}

function openProductModal(id) {
  const p = ITEMS.find(x => String(x.id) === String(id));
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
      ? `<img src="${imgSrc}" alt="${p.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'item-fallback-art',textContent:'${p.name}'}))">`
      : `<div class="item-fallback-art">${p.name}</div>`;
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
    if (!favorites.length) {
      box.innerHTML = `<p class="drawer-hint">В избранном пока пусто. Нажми сердечко на карточке товара.</p>`;
      return;
    }
    box.innerHTML = favorites.map(id => {
      const p = getProductById(id);
      return `
        <div class="drawer-list-card">
          <div><b>${p.name}</b><small>${fmtPrice(p.price, p.currency)}</small></div>
          <div style="display:flex;gap:6px">
            <button class="drawer-mini-btn" data-drawer-open="${p.id}" type="button">Открыть</button>
            <button class="drawer-mini-btn" data-remove-fav="${p.id}" type="button">Убрать</button>
          </div>
        </div>
      `;
    }).join('');
    box.querySelectorAll('[data-drawer-open]').forEach(b => b.addEventListener('click', () => {
      closeDrawer();
      openProductModal(b.dataset.drawerOpen);
    }));
    box.querySelectorAll('[data-remove-fav]').forEach(b => b.addEventListener('click', () => {
      toggleFavorite(b.dataset.removeFav);
      renderDrawerTab('favorites');
    }));
  } else if (tab === 'cart') {
    $('#drawerCartBtn')?.classList.add('active');
    if (!cart.length) {
      box.innerHTML = `<p class="drawer-hint">Корзина пуста. Добавь позицию из каталога.</p>`;
      return;
    }
    const rows = cart.map(entry => {
      const p = getProductById(entry.id);
      const title = entry.name || p.name;
      const qty = Number(entry.qty) || 1;
      return `
        <div class="drawer-list-card">
          <div><b>${title} × ${qty}</b><small>${fmtPrice(p.price, p.currency)}</small></div>
          <button class="drawer-mini-btn" data-remove-cart="${entry.id}" type="button">Убрать</button>
        </div>
      `;
    }).join('');
    box.innerHTML = `${rows}<a class="btn-red btn-link" href="${buildTgUrl()}" target="_blank" rel="noopener noreferrer">Оформить в @mediummi ↗</a>`;
    box.querySelectorAll('[data-remove-cart]').forEach(b => b.addEventListener('click', () => {
      cart = cart.filter(x => String(x.id) !== String(b.dataset.removeCart));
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
  applyTheme(currentTheme);
  initIntro();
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
  $('#drawerThemeBtn')?.addEventListener('click', toggleTheme);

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
      syncTelegramTheme(currentTheme);
    } catch (_) {}
  }
});
