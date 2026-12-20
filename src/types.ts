export interface Product {
  id: number;
  name: string;
  team: string;
  season: string;
  price: number;
  image: string;
  category: 'Home' | 'Away' | 'Third' | 'Retro';
  sizes: string[];
  description: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}