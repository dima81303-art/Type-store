// TYPE SHOP — настройки магазина. Измени Telegram-ссылку и данные товаров здесь.
const SHOP = {
  // Вставь сюда username менеджера, например: 'https://t.me/my_username'
  telegram: 'https://t.me/TYPE_SHOP_CONTACT',
  products: [
    {
      id:'christmas', tag:'LIMITED EDITION', name:'Christmas Edition',
      subtitle:'Зимний дизайн с праздничным характером.', price:'Цена по запросу',
      badge:'НОВИНКА', category:'christmas',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/christmas-main.png','assets/christmas-detail.png'],
      description:'Зимняя концепция TYPE SHOP с красным оформлением и праздничными деталями. Комплектацию, доступность и сроки подтвердим лично.'
    },
    {
      id:'coffee', tag:'WOOD COLLECTION', name:'Coffee Edition',
      subtitle:'Тёплая фактура дерева и кофейная эстетика.', price:'Цена по запросу',
      badge:'WOOD', category:'coffee',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/coffee-main.png'],
      description:'Коллекция с древесной отделкой и атмосферой кофейни. Финальный вариант отделки и комплектация подтверждаются перед предзаказом.'
    },
    {
      id:'classic', tag:'CORE COLLECTION', name:'Classic Design',
      subtitle:'Лаконичный дизайн вне сезона.', price:'Цена по запросу',
      badge:'CLASSIC', category:'classic',
      status:'Предзаказ — уточняется', shipping:'Дата отправки уточняется',
      images:['assets/original-main.png','assets/collection.png'],
      description:'Базовая коллекция TYPE SHOP с лаконичным оформлением. Подробности по модели можно уточнить в личной переписке.'
    }
  ]
};

const $ = selector => document.querySelector(selector);
let activeProduct = null;
let activeImage = 0;
let currentFilter = 'all';

function contact() {
  if (!SHOP.telegram || SHOP.telegram.includes('TYPE_SHOP_CONTACT')) {
    alert('Сначала укажи Telegram менеджера в файле app.js: SHOP.telegram.');
    return;
  }
  if (window.Telegram?.WebApp?.openTelegramLink) {
    window.Telegram.WebApp.openTelegramLink(SHOP.telegram);
  } else {
    window.open(SHOP.telegram, '_blank', 'noopener');
  }
}

function renderProducts() {
  const products = SHOP.products.filter(p => currentFilter === 'all' || p.category === currentFilter);
  $('#count').textContent = `${products.length} МОДЕЛИ`;
  $('#productGrid').innerHTML = products.map(p => `
    <article class="product-card">
      <button class="card-image" data-open="${p.id}" aria-label="Открыть ${p.name}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <span class="badge">${p.badge}</span>
      </button>
      <div class="card-body">
        <h3>${p.name}</h3><p>${p.subtitle}</p>
        <div class="card-foot"><span class="price">${p.price}</span>
        <button class="details-btn" data-open="${p.id}">Подробнее ↗</button></div>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-open]').forEach(button =>
    button.addEventListener('click', () => openProduct(button.dataset.open))
  );
}

function openProduct(id) {
  activeProduct = SHOP.products.find(p => p.id === id);
  if (!activeProduct) return;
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
}

function renderGallery() {
  const product = activeProduct;
  $('#modalImage').src = product.images[activeImage];
  $('#modalImage').alt = `${product.name}, фото ${activeImage + 1}`;
  $('#thumbs').innerHTML = product.images.map((src, index) => `
    <button class="${index === activeImage ? 'active' : ''}" data-thumb="${index}" aria-label="Фото ${index + 1}">
      <img src="${src}" alt="" loading="lazy">
    </button>`).join('');
  document.querySelectorAll('[data-thumb]').forEach(button =>
    button.addEventListener('click', () => {
      activeImage = Number(button.dataset.thumb);
      renderGallery();
    })
  );
  const hasSeveral = product.images.length > 1;
  document.querySelectorAll('.gallery-arrow').forEach(button => {
    button.style.display = hasSeveral ? '' : 'none';
  });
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
}

document.querySelectorAll('.collection-chip').forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll('.collection-chip').forEach(item =>
      item.classList.toggle('active', item === button)
    );
    renderProducts();
  });
});

$('#goCatalog').addEventListener('click', () => $('#catalog').scrollIntoView({behavior:'smooth'}));
['#contactTop','#contactBottom','#contactNav','#modalContact'].forEach(selector =>
  $(selector).addEventListener('click', contact)
);
$('#closeModal').addEventListener('click', closeModal);
$('#prevImage').addEventListener('click', () => stepImage(-1));
$('#nextImage').addEventListener('click', () => stepImage(1));
$('#modal').addEventListener('click', event => { if (event.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
  if (event.key === 'ArrowRight') stepImage(1);
  if (event.key === 'ArrowLeft') stepImage(-1);
});

let touchStartX = 0;
$('#modalImage').addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].screenX;
}, {passive:true});
$('#modalImage').addEventListener('touchend', event => {
  const diff = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 45) stepImage(diff < 0 ? 1 : -1);
}, {passive:true});

if (window.Telegram?.WebApp) {
  Telegram.WebApp.ready();
  Telegram.WebApp.expand();
  try {
    Telegram.WebApp.setHeaderColor('#ffffff');
    Telegram.WebApp.setBackgroundColor('#ffffff');
  } catch (_) {}
}
renderProducts();
