// TYPE SHOP — каталог и контакты. Укажи реальный Telegram username менеджера ниже.
const SHOP = {
  telegram: 'https://t.me/TYPE_SHOP_CONTACT',
  products: [
    {
      id:'coffee', tag:'WOOD COLLECTION', name:'Coffee Edition',
      subtitle:'Тёплая древесная отделка и кофейный характер.', price:'Цена по запросу',
      badge:'COFFEE EDITION', category:'coffee',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/coffee-main.png'], tags:['Деревянная отделка','Java Monster','Тёплая палитра'],
      description:'Coffee Edition — мини-холодильник с тёплой деревянной отделкой, кофейной графикой и фирменным характером Java Monster. Это концепт внешнего оформления; комплектацию, доступность, стоимость и сроки отправки подтвердим перед заказом.'
    },
    {
      id:'classic', tag:'CORE COLLECTION', name:'Classic Edition',
      subtitle:'Чёрный корпус и фирменный зелёный акцент.', price:'Цена по запросу',
      badge:'CLEAN DESIGN', category:'classic',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/classic-main.png'], tags:['Чёрный корпус','Зелёный логотип','Минимализм'],
      description:'Classic Edition — строгий полностью чёрный корпус с контрастным зелёным логотипом Monster. Никаких дополнительных узоров и декоративных элементов: только лаконичный фирменный дизайн. Характеристики и комплектацию уточним перед заказом.'
    },
    {
      id:'christmas', tag:'LIMITED EDITION', name:'Christmas Edition',
      subtitle:'Зимняя графика в белом, красном и зелёном цветах.', price:'Цена по запросу',
      badge:'LIMITED EDITION', category:'christmas',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/christmas-main.png','assets/christmas-detail.png'], tags:['Зимняя графика','Белый · красный · зелёный','Сезонная серия'],
      description:'Christmas Edition — праздничное оформление в белой, красной и зелёной палитре: снежинки, зимние детали и логотип Monster в трёх цветах. Лимитированная сезонная концепция. Доступность, комплектацию, стоимость и сроки отправки подтвердим перед заказом.'
    }
  ]
};

const $ = selector => document.querySelector(selector);
let activeProduct = null;
let activeImage = 0;
let currentFilter = 'all';
let lastFocusedElement = null;

function contact(product = null) {
  if (!SHOP.telegram || SHOP.telegram.includes('TYPE_SHOP_CONTACT')) {
    alert('Контакт менеджера ещё не настроен. Укажи Telegram-ссылку в app.js в поле SHOP.telegram.');
    return;
  }
  const url = SHOP.telegram;
  if (window.Telegram?.WebApp?.openTelegramLink) Telegram.WebApp.openTelegramLink(url);
  else window.open(url, '_blank', 'noopener,noreferrer');
}

function renderProducts() {
  const products = SHOP.products.filter(p => currentFilter === 'all' || p.category === currentFilter);
  $('#count').textContent = `${String(products.length).padStart(2,'0')} МОДЕЛИ`;
  $('#productGrid').innerHTML = products.map(p => `
    <article class="product-card product-${p.id}">
      <button class="card-image" data-open="${p.id}" type="button" aria-label="Открыть ${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" decoding="async">
        <span class="badge">${p.badge}</span>
      </button>
      <div class="card-body">
        <div class="card-meta"><span>${p.tag}</span><span>TYPE / 0${SHOP.products.indexOf(p)+1}</span></div>
        <h3>${p.name}</h3><p>${p.subtitle}</p>
        <div class="card-tags">${p.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <div class="card-foot"><span class="price">${p.price}</span>
        <button class="details-btn" data-open="${p.id}" type="button">Подробнее <span>↗</span></button></div>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openProduct(button.dataset.open)));
}

function openProduct(id) {
  activeProduct = SHOP.products.find(p => p.id === id);
  if (!activeProduct) return;
  lastFocusedElement = document.activeElement;
  activeImage = 0;
  $('#modalTag').textContent = activeProduct.tag;
  $('#modalTitle').textContent = activeProduct.name;
  $('#modalDescription').textContent = activeProduct.description;
  $('#modalPrice').textContent = activeProduct.price;
  $('#modalStatus').textContent = activeProduct.status;
  $('#modalShipping').textContent = activeProduct.shipping;
  renderGallery();
  $('#modal').classList.add('open');
  $('#modal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#closeModal').focus();
}

function renderGallery() {
  const product = activeProduct;
  $('#modalImage').src = product.images[activeImage];
  $('#modalImage').alt = `${product.name}, фото ${activeImage + 1}`;
  $('#galleryCounter').textContent = `${String(activeImage+1).padStart(2,'0')} / ${String(product.images.length).padStart(2,'0')}`;
  $('#thumbs').innerHTML = product.images.map((src, index) => `
    <button class="${index === activeImage ? 'active' : ''}" data-thumb="${index}" type="button" aria-label="Фото ${index + 1}" aria-pressed="${index === activeImage}">
      <img src="${src}" alt="" loading="lazy" decoding="async">
    </button>`).join('');
  document.querySelectorAll('[data-thumb]').forEach(button => button.addEventListener('click', () => {
    activeImage = Number(button.dataset.thumb);
    renderGallery();
  }));
  const hasSeveral = product.images.length > 1;
  document.querySelectorAll('.gallery-arrow').forEach(button => button.style.display = hasSeveral ? '' : 'none');
  $('#thumbs').style.display = hasSeveral ? 'flex' : 'none';
  $('.gallery-hint').style.display = hasSeveral ? 'block' : 'none';
}

function stepImage(delta) {
  if (!activeProduct || activeProduct.images.length < 2) return;
  activeImage = (activeImage + delta + activeProduct.images.length) % activeProduct.images.length;
  renderGallery();
}

function closeModal() {
  $('#modal').classList.remove('open');
  $('#modal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement?.focus) lastFocusedElement.focus();
}

document.querySelectorAll('.collection-chip').forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll('.collection-chip').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderProducts();
}));

$('#goCatalog').addEventListener('click', () => $('#catalog').scrollIntoView({behavior:'smooth',block:'start'}));
['#contactTop','#contactBottom','#contactNav','#modalContact'].forEach(selector => $(selector).addEventListener('click', () => contact(activeProduct)));
$('#closeModal').addEventListener('click', closeModal);
$('#prevImage').addEventListener('click', () => stepImage(-1));
$('#nextImage').addEventListener('click', () => stepImage(1));
$('#modal').addEventListener('click', event => { if (event.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#modal').classList.contains('open')) closeModal();
  if (event.key === 'ArrowRight') stepImage(1);
  if (event.key === 'ArrowLeft') stepImage(-1);
});

let touchStartX = 0;
$('#modalImage').addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, {passive:true});
$('#modalImage').addEventListener('touchend', event => {
  const diff = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 45) stepImage(diff < 0 ? 1 : -1);
}, {passive:true});

// Telegram Mini App: expand the viewport and match the white storefront theme.
if (window.Telegram?.WebApp) {
  Telegram.WebApp.ready();
  Telegram.WebApp.expand();
  try {
    Telegram.WebApp.setHeaderColor('#ffffff');
    Telegram.WebApp.setBackgroundColor('#ffffff');
    Telegram.WebApp.enableClosingConfirmation?.();
  } catch (_) {}
}

renderProducts();
