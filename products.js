// КАТАЛОГ ТОВАРОВ TYPE SHOP
// Чтобы добавить товар, скопируй один объект целиком, вставь его ниже и измени поля.
// images — пути к фотографиям в папке assets. Порядок фотографий = порядок в галерее.
// sortOrder — чем меньше число, тем выше карточка. active:false скрывает товар.
const PRODUCTS = [
  {
    id: 'coffee', active: true, sortOrder: 1,
    tag: 'WOOD COLLECTION', name: 'Coffee Edition',
    subtitle: 'Тёплая древесная отделка и кофейный характер.',
    price: null, oldPrice: null, discount: 0, currency: '₸',
    badge: 'COFFEE EDITION', category: 'coffee',
    status: 'Предзаказ — уточняется', availability: 'Уточняйте наличие',
    shipping: 'Дата отправки уточняется',
    images: ['assets/coffee-main.png'],
    tags: ['Деревянная отделка', 'Java Monster', 'Тёплая палитра'],
    description: 'Coffee Edition — мини-холодильник с тёплой деревянной отделкой, кофейной графикой и фирменным характером Java Monster. Это концепт внешнего оформления; комплектацию, доступность, стоимость и сроки отправки подтвердим перед заказом.'
  },
  {
    id: 'classic', active: true, sortOrder: 2,
    tag: 'CORE COLLECTION', name: 'Classic Edition',
    subtitle: 'Чёрный корпус и фирменный зелёный акцент.',
    price: null, oldPrice: null, discount: 0, currency: '₸',
    badge: 'CLEAN DESIGN', category: 'classic',
    status: 'Предзаказ — уточняется', availability: 'Уточняйте наличие',
    shipping: 'Дата отправки уточняется',
    images: ['assets/classic-main.png'],
    tags: ['Чёрный корпус', 'Зелёный логотип', 'Минимализм'],
    description: 'Classic Edition — строгий полностью чёрный корпус с контрастным зелёным логотипом Monster. Никаких дополнительных узоров и декоративных элементов: только лаконичный фирменный дизайн. Характеристики и комплектацию уточним перед заказом.'
  },
  {
    id: 'christmas', active: true, sortOrder: 3,
    tag: 'LIMITED EDITION', name: 'Christmas Edition',
    subtitle: 'Зимняя графика в белом, красном и зелёном цветах.',
    price: null, oldPrice: null, discount: 0, currency: '₸',
    badge: 'LIMITED EDITION', category: 'christmas',
    status: 'Предзаказ — уточняется', availability: 'Уточняйте наличие',
    shipping: 'Дата отправки уточняется',
    images: ['assets/christmas-main.png', 'assets/christmas-detail.png'],
    tags: ['Зимняя графика', 'Белый · красный · зелёный', 'Сезонная серия'],
    description: 'Christmas Edition — праздничное оформление в белой, красной и зелёной палитре: снежинки, зимние детали и логотип Monster в трёх цветах. Лимитированная сезонная концепция. Доступность, комплектацию, стоимость и сроки отправки подтвердим перед заказом.'
  }
];
