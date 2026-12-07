const DEFAULT_FRIDGE_SPECS = [
  { label: 'Тип управления', value: 'механическое' },
  { label: 'Объём камеры', value: '81 л' },
  { label: 'Количество полок', value: '3 шт.' },
  { label: 'Габариты (В×Ш×Г)', value: '68 × 44.5 × 50 см' },
  { label: 'Открытие дверцы', value: 'направо' },
  { label: 'Энергопотребление', value: 'класс A+' }
];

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
    images: ['assets/christmas-main.png', 'assets/coffee-main.png'],
    specs: DEFAULT_FRIDGE_SPECS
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
    images: ['assets/coffee-main.png'],
    specs: DEFAULT_FRIDGE_SPECS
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
    images: [],
    specs: DEFAULT_FRIDGE_SPECS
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
    images: [],
    specs: DEFAULT_FRIDGE_SPECS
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
    images: [],
    specs: DEFAULT_FRIDGE_SPECS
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
    images: [],
    specs: DEFAULT_FRIDGE_SPECS
  }
];

const MONSTER_FLAVORS = [
  {
    id: 'usa',
    line1: 'ULTRA',
    line2: 'RED WHITE & BLUE',
    clawFill: 'url(#silverClaw)',
    clawStroke: '#111111',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="62" fill="#183684"/>
      <polygon points="18,29 19.6,33.5 24.4,33.5 20.5,36.3 22,40.8 18,38 14,40.8 15.5,36.3 11.6,33.5 16.4,33.5" fill="#ffffff"/>
      <polygon points="34,27 35.6,31.5 40.4,31.5 36.5,34.3 38,38.8 34,36 30,38.8 31.5,34.3 27.6,31.5 32.4,31.5" fill="#ffffff"/>
      <polygon points="50,29 51.6,33.5 56.4,33.5 52.5,36.3 54,40.8 50,38 46,40.8 47.5,36.3 43.6,33.5 48.4,33.5" fill="#ffffff"/>
      <polygon points="64,32 65.4,36 69.6,36 66.2,38.4 67.5,42.4 64,40 60.5,42.4 61.8,38.4 58.4,36 62.6,36" fill="#ffffff"/>
      <polygon points="24,45 25.4,49 29.6,49 26.2,51.4 27.5,55.4 24,53 20.5,55.4 21.8,51.4 18.4,49 22.6,49" fill="#ffffff"/>
      <polygon points="41,44 42.4,48 46.6,48 43.2,50.4 44.5,54.4 41,52 37.5,54.4 38.8,50.4 35.4,48 39.6,48" fill="#ffffff"/>
      <polygon points="57,47 58.4,51 62.6,51 59.2,53.4 60.5,57.4 57,55 53.5,57.4 54.8,53.4 51.4,51 55.6,51" fill="#ffffff"/>
      <g transform="rotate(-17 40 122)">
        <rect x="-18" y="76" width="116" height="9" fill="#d9232e"/>
        <rect x="-18" y="85" width="116" height="9" fill="#f8fafc"/>
        <rect x="-18" y="94" width="116" height="9" fill="#d9232e"/>
        <rect x="-18" y="103" width="116" height="9" fill="#f8fafc"/>
        <rect x="-18" y="112" width="116" height="9" fill="#d9232e"/>
        <rect x="-18" y="121" width="116" height="9" fill="#f8fafc"/>
        <rect x="-18" y="130" width="116" height="9" fill="#d9232e"/>
        <rect x="-18" y="139" width="116" height="16" fill="#f8fafc"/>
      </g>
      <text x="40" y="25.5" text-anchor="middle" font-size="6.4" font-weight="900" letter-spacing="0.8" fill="#ffffff">ULTRA</text>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'lemonade',
    line1: 'STRAWBERRY',
    line2: 'LEMONADE',
    clawFill: '#dc2626',
    clawStroke: '#111111',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#f8fafc"/>
      <rect x="6" y="18" width="68" height="8" fill="#1d4ed8"/>
      <text x="40" y="25" text-anchor="middle" font-size="5.6" font-weight="900" letter-spacing="0.4" fill="#ffffff">STRAWBERRY LEMONADE</text>
      <path d="M6 124 Q24 116 40 123 Q56 130 74 121 L74 139 Q56 146 40 139 Q24 132 6 139 Z" fill="#dc2626"/>
      <path d="M6 138 Q40 132 74 138 L74 152 L6 152 Z" fill="#1d4ed8"/>
      <text x="40" y="133.5" text-anchor="middle" font-size="6.8" font-weight="900" letter-spacing="0.6" fill="#ffffff">JUICE MONSTER</text>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'grape',
    line1: 'JUICE',
    line2: 'VOODOO GRAPE',
    clawFill: '#7e22ce',
    clawStroke: '#111111',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#e8f332"/>
      <path d="M6 18 L74 18 L74 27 L6 27 Z" fill="#111111" opacity="0.14"/>
      <text x="40" y="25" text-anchor="middle" font-size="5.8" font-weight="900" letter-spacing="0.5" fill="#111111">VOODOO GRAPE</text>
      <circle cx="12" cy="82" r="5" fill="#f8fafc" opacity="0.55"/>
      <circle cx="68" cy="76" r="4.5" fill="#ec4899" opacity="0.55"/>
      <path d="M6 125 L74 125 L74 152 L6 152 Z" fill="#111111" opacity="0.88"/>
      <text x="40" y="134" text-anchor="middle" font-size="6.8" font-weight="900" letter-spacing="0.6" fill="#c084fc">JUICE MONSTER</text>
      <circle cx="17" cy="143" r="2.8" fill="#ec4899"/>
      <circle cx="31" cy="143" r="2.8" fill="#22d3ee"/>
      <circle cx="49" cy="143" r="2.8" fill="#facc15"/>
      <circle cx="63" cy="143" r="2.8" fill="#f97316"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'dragon',
    line1: 'DRAGON TEA',
    line2: 'LEMON',
    clawFill: '#92400e',
    clawStroke: '#291506',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#65a30d"/>
      <text x="40" y="25.5" text-anchor="middle" font-size="6.4" font-weight="900" letter-spacing="0.7" fill="#fef08a">LEMON</text>
      <!-- Контур дракона на заднем плане банки -->
      <path d="M13 116 C12 96, 20 82, 34 86 C46 89, 54 104, 65 92 C69 87, 68 78, 62 76 C57 74, 54 79, 58 82" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" opacity="0.82"/>
      <circle cx="61" cy="77" r="1.4" fill="#dc2626"/>
      <rect x="6" y="126" width="68" height="26" fill="#365314"/>
      <text x="40" y="135" text-anchor="middle" font-size="6.4" font-weight="900" letter-spacing="0.5" fill="#fef08a">MONSTER ENERGY</text>
      <text x="40" y="144.5" text-anchor="middle" font-size="5.6" font-weight="800" letter-spacing="0.4" fill="#fde047">DRAGON TEA</text>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'pipeline',
    line1: 'JUICE',
    line2: 'PIPELINE PUNCH',
    clawFill: '#fbcfe8',
    clawStroke: '#831843',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#f472b6"/>
      <text x="40" y="25.2" text-anchor="middle" font-size="5.6" font-weight="900" letter-spacing="0.5" fill="#ffffff">PIPELINE PUNCH</text>
      <rect x="6" y="126" width="68" height="26" fill="#be185d"/>
      <text x="40" y="135" text-anchor="middle" font-size="6.6" font-weight="900" letter-spacing="0.5" fill="#fbcfe8">JUICE MONSTER</text>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'mango',
    line1: 'JUICE',
    line2: 'MANGO LOCO',
    clawFill: '#f59e0b',
    clawStroke: '#1e293b',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#38bdf8"/>
      <text x="40" y="25.2" text-anchor="middle" font-size="6" font-weight="900" letter-spacing="0.6" fill="#fef08a">MANGO LOCO</text>
      <path d="M6 125 L74 125 L74 152 L6 152 Z" fill="#0369a1"/>
      <text x="40" y="134.5" text-anchor="middle" font-size="6.6" font-weight="900" letter-spacing="0.5" fill="#fde047">JUICE MONSTER</text>
      <circle cx="18" cy="144" r="2.6" fill="#fbbf24"/>
      <circle cx="40" cy="144" r="2.6" fill="#fb7185"/>
      <circle cx="62" cy="144" r="2.6" fill="#34d399"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  },
  {
    id: 'pacific',
    line1: 'JUICE',
    line2: 'PACIFIC PUNCH',
    clawFill: '#dc2626',
    clawStroke: '#111111',
    renderArtwork: (uid) => `
      <rect x="6" y="18" width="68" height="134" fill="#fef3c7"/>
      <text x="40" y="25.2" text-anchor="middle" font-size="5.6" font-weight="900" letter-spacing="0.5" fill="#b91c1c">PACIFIC PUNCH</text>
      <path d="M6 125 L74 125 L74 152 L6 152 Z" fill="#991b1b"/>
      <text x="40" y="134.5" text-anchor="middle" font-size="6.6" font-weight="900" letter-spacing="0.5" fill="#fef3c7">JUICE MONSTER</text>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylShade-${uid})"/>
      <rect x="6" y="18" width="68" height="134" fill="url(#cylHighlight-${uid})"/>
    `
  }
];

function buildRealisticCanSvg(flavor, uid) {
  return `
    <svg class="monster-can-svg" viewBox="0 0 80 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="canBodyClip-${uid}">
          <rect x="6" y="18" width="68" height="134" rx="5"/>
        </clipPath>
        <linearGradient id="cylShade-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(0,0,0,0.34)"/>
          <stop offset="18%" stop-color="rgba(0,0,0,0.04)"/>
          <stop offset="52%" stop-color="rgba(255,255,255,0.06)"/>
          <stop offset="84%" stop-color="rgba(0,0,0,0.16)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.38)"/>
        </linearGradient>
        <linearGradient id="cylHighlight-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(255,255,255,0)"/>
          <stop offset="22%" stop-color="rgba(255,255,255,0.48)"/>
          <stop offset="30%" stop-color="rgba(255,255,255,0.12)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </linearGradient>
        <linearGradient id="metalRim-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6b7280"/>
          <stop offset="22%" stop-color="#f3f4f6"/>
          <stop offset="48%" stop-color="#d1d5db"/>
          <stop offset="76%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#4b5563"/>
        </linearGradient>
        <linearGradient id="silverClaw" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#e5e7eb"/>
          <stop offset="100%" stop-color="#9ca3af"/>
        </linearGradient>
      </defs>

      <!-- Верхний объёмный обод, крышка и ключ -->
      <rect x="7" y="4" width="66" height="15" rx="6.5" fill="url(#metalRim-${uid})" stroke="#374151" stroke-width="1"/>
      <ellipse cx="40" cy="9.5" rx="25" ry="4.5" fill="#d1d5db" stroke="#4b5563" stroke-width="0.9"/>
      <ellipse cx="40" cy="9.5" rx="12" ry="2.4" fill="#9ca3af"/>
      <ellipse cx="35.5" cy="9" rx="6" ry="2.1" fill="#f3f4f6" stroke="#374151" stroke-width="0.8"/>
      <circle cx="33.5" cy="9" r="1.2" fill="#6b7280"/>

      <!-- Основной корпус банки -->
      <g clip-path="url(#canBodyClip-${uid})">
        ${flavor.renderArtwork(uid)}

        <!-- Фирменные рваные когти Monster по центру -->
        <g transform="translate(17, 35) scale(0.43)" fill="${flavor.clawFill}" stroke="${flavor.clawStroke}" stroke-width="6.5" stroke-linejoin="round">
          <path d="M18 12 L34 24 L46 14 L56 30 L68 24 L62 48 L74 62 L62 78 L68 98 L56 118 L62 142 L48 166 L54 192 L44 220 L50 248 L40 278 L34 252 L38 222 L30 194 L36 166 L28 140 L34 114 L24 90 L32 66 L18 46 L26 30 Z"/>
          <path d="M78 8 L98 22 L114 8 L128 24 L144 18 L134 44 L148 62 L134 82 L142 106 L128 132 L136 160 L122 190 L128 220 L116 252 L122 282 L110 256 L114 220 L104 190 L110 158 L100 128 L108 100 L96 74 L106 48 L88 28 Z"/>
          <path d="M148 16 L166 30 L180 20 L190 38 L200 34 L190 58 L200 78 L186 100 L194 124 L180 152 L186 180 L174 210 L180 240 L168 220 L172 188 L162 158 L168 128 L158 100 L166 74 L154 50 L162 32 Z"/>
        </g>
      </g>

      <!-- Нижний металлический обод -->
      <rect x="7" y="151" width="66" height="14" rx="6" fill="url(#metalRim-${uid})" stroke="#374151" stroke-width="1"/>
      <line x1="11" y1="160.5" x2="69" y2="160.5" stroke="#4b5563" stroke-width="1.2"/>
    </svg>
  `;
}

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

    const specs = Array.isArray(item.specs) && item.specs.length ? item.specs : DEFAULT_FRIDGE_SPECS;

    return {
      ...item,
      id,
      name,
      categories: Array.from(cats),
      specs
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
    currency: CFG.currency || '₸',
    specs: DEFAULT_FRIDGE_SPECS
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

function initFallingCans() {
  const container = document.getElementById('fallingCansBg');
  if (!container) return;

  const count = window.innerWidth < 600 ? 11 : 16;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const flavor = MONSTER_FLAVORS[i % MONSTER_FLAVORS.length];
    const uid = `${flavor.id}-${i}`;
    const leftPct = ((i + 0.5) / count) * 100 + ((i % 2 === 0 ? -1 : 1) * 1.4);
    const clampedLeft = Math.max(2, Math.min(91, leftPct));
    const size = 44 + ((i * 7) % 18);
    const duration = 11 + ((i * 3) % 8);
    const delay = -((i * 1.7) % duration);
    const tilt = ((i % 5) - 2) * 8;
    const drift = ((i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6));
    const opacity = currentTheme === 'dark' ? 0.21 : 0.25;

    const el = document.createElement('div');
    el.className = 'falling-can';
    el.style.left = `${clampedLeft}%`;
    el.style.setProperty('--can-size', `${size}px`);
    el.style.setProperty('--fall-duration', `${duration}s`);
    el.style.setProperty('--fall-delay', `${delay}s`);
    el.style.setProperty('--sway-duration', `${3.8 + (i % 3) * 1.1}s`);
    el.style.setProperty('--can-tilt', `${tilt}deg`);
    el.style.setProperty('--drift-x', `${drift}px`);
    el.style.setProperty('--can-opacity', String(opacity));

    const inner = document.createElement('div');
    inner.className = 'falling-can-inner';
    inner.innerHTML = buildRealisticCanSvg(flavor, uid);

    el.appendChild(inner);
    fragment.appendChild(el);
  }

  container.innerHTML = '';
  container.appendChild(fragment);
}

function updateCansOpacityForTheme(theme) {
  const opacity = theme === 'dark' ? '0.21' : '0.25';
  document.querySelectorAll('.falling-can').forEach(can => {
    can.style.setProperty('--can-opacity', opacity);
  });
}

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
  updateCansOpacityForTheme(currentTheme);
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

function renderProductSpecs(product) {
  const body = $('#productModal .pm-body');
  if (!body) return;

  let specsBox = body.querySelector('#pmSpecs');
  if (!specsBox) {
    specsBox = document.createElement('div');
    specsBox.id = 'pmSpecs';
    specsBox.className = 'pm-specs';
    const priceRow = body.querySelector('.pm-price-row');
    if (priceRow) body.insertBefore(specsBox, priceRow);
    else body.appendChild(specsBox);
  }

  const rows = Array.isArray(product.specs) && product.specs.length ? product.specs : DEFAULT_FRIDGE_SPECS;
  specsBox.innerHTML = rows.map(row => `
    <div class="pm-spec-row">
      <span>${row.label}</span>
      <strong>${row.value}</strong>
    </div>
  `).join('');
}

function openProductModal(id) {
  const p = ITEMS.find(x => String(x.id) === String(id));
  if (!p) return;
  currentProduct = p;

  if ($('#pmBadge')) $('#pmBadge').textContent = p.badge || 'НОВОГОДНИЙ ДРОП';
  if ($('#pmTitle')) $('#pmTitle').textContent = p.name;
  if ($('#pmDesc')) $('#pmDesc').textContent = p.description || p.subtitle || '';
  renderProductSpecs(p);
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
  initFallingCans();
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
