import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'FC Barcelona Home Kit',
    team: 'Barcelona',
    category: 'Home',
    season: 'Сезон 2025/26',
    price: 89,
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://placehold.co/800x1000/1e1b4b/f43f5e?text=BARCELONA+HOME',
  },
  {
    id: 2,
    name: 'PSG Home Kit',
    team: 'Paris Saint-Germain',
    category: 'Home',
    season: 'Сезон 2025/26',
    price: 92,
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://placehold.co/800x1000/0f172a/ef4444?text=PSG+HOME',
  },
  {
    id: 3,
    name: 'Real Madrid Away Kit',
    team: 'Real Madrid',
    category: 'Away',
    season: 'Сезон 2025/26',
    price: 95,
    sizes: ['M', 'L', 'XL'],
    image: 'https://placehold.co/800x1000/1e293b/f8fafc?text=REAL+MADRID+AWAY',
  },
];
