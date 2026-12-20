import heroImg from '../assets/hero.png';
import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'FC Barcelona Home Kit',
    team: 'Barcelona',
    season: '2025/26',
    price: 89,
    image: heroImg,
    category: 'Home',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Официальный дизайн домашней формы Барселоны. Лёгкая дышащая ткань.',
  },
  {
    id: 2,
    name: 'PSG Home Kit',
    team: 'Paris Saint-Germain',
    season: '2025/26',
    price: 92,
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80',
    category: 'Home',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Классическая синяя форма ПСЖ с обновлённым воротником и деталями.',
  },
  {
    id: 3,
    name: 'Real Madrid Away Kit',
    team: 'Real Madrid',
    season: '2025/26',
    price: 95,
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80',
    category: 'Away',
    sizes: ['M', 'L', 'XL'],
    description: 'Гостевой комплект Реал Мадрид с улучшенной вентиляцией.',
  },
  {
    id: 4,
    name: 'Manchester City Home Kit',
    team: 'Manchester City',
    season: '2025/26',
    price: 88,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
    category: 'Home',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Небесно-голубая домашняя футболка Манчестер Сити.',
  },
];
