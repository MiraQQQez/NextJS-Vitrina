export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  specifications?: {
    [key: string]: string;
  };
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Смартфон iPhone 15 Pro",
    price: 129990,
    image: "/images/iphone-15-pro.jpg",
    description: "Последний флагманский смартфон от Apple с титановым корпусом, процессором A17 Pro и улучшенной камерой.",
    category: "Смартфоны",
    specifications: {
      "Экран": "6.1 дюйма, Super Retina XDR",
      "Процессор": "A17 Pro",
      "Память": "256 ГБ",
      "Камера": "48 Мп + 12 Мп + 12 Мп",
      "Батарея": "3274 мАч"
    },
    inStock: true
  },
  {
    id: 2,
    name: "Ноутбук MacBook Air M2",
    price: 119990,
    image: "/images/macbook-air-m2.jpg",
    description: "Тонкий и легкий ноутбук с мощным процессором M2, идеален для работы и творчества.",
    category: "Ноутбуки",
    specifications: {
      "Экран": "13.6 дюйма, Liquid Retina",
      "Процессор": "Apple M2",
      "Память": "8 ГБ RAM, 256 ГБ SSD",
      "Вес": "1.24 кг"
    },
    inStock: true
  },
  {
    id: 3,
    name: "Наушники AirPods Pro 2",
    price: 24990,
    image: "/images/airpods-pro-2.jpg",
    description: "Беспроводные наушники с активным шумоподавлением и пространственным аудио.",
    category: "Аудиотехника",
    specifications: {
      "Тип": "Внутриканальные",
      "Шумоподавление": "Активное",
      "Время работы": "6 часов + 24 часа с кейсом",
      "Защита": "IPX4"
    },
    inStock: true
  },
  {
    id: 4,
    name: "Смарт-часы Apple Watch Series 9",
    price: 44990,
    image: "/images/apple-watch-s9.jpg",
    description: "Умные часы с датчиком здоровья, GPS и функцией вызова экстренных служб.",
    category: "Умные часы",
    specifications: {
      "Экран": "Always-On Retina LTPO OLED",
      "Корпус": "Алюминий",
      "Водозащита": "50 метров",
      "Батарея": "до 36 часов"
    },
    inStock: false
  },
  {
    id: 5,
    name: "Планшет iPad Pro 12.9",
    price: 99990,
    image: "/images/ipad-pro-12-9.jpg",
    description: "Профессиональный планшет с дисплеем Liquid Retina XDR и поддержкой Apple Pencil.",
    category: "Планшеты",
    specifications: {
      "Экран": "12.9 дюйма, Liquid Retina XDR",
      "Процессор": "M2",
      "Память": "128 ГБ",
      "Камера": "12 Мп + 10 Мп"
    },
    inStock: true
  },
  {
    id: 6,
    name: "Камера Sony Alpha A7 IV",
    price: 189990,
    image: "/images/sony-a7-iv.jpg",
    description: "Полнокадровая беззеркальная камера с матрицей 33 Мп и 5-осевой стабилизацией.",
    category: "Фотоаппараты",
    specifications: {
      "Матрица": "33 Мп, Full-Frame",
      "Видео": "4K 60fps",
      "ISO": "100-51200",
      "Экран": "3 дюйма, сенсорный"
    },
    inStock: true
  }
];

export const categories = [
  "Все товары",
  "Смартфоны",
  "Ноутбуки",
  "Аудиотехника",
  "Умные часы",
  "Планшеты",
  "Фотоаппараты"
];
