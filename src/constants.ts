export interface Product {
  id: string;
  name: string;
  priceMin: number;
  priceMax: number;
  image: string;
  category: string;
  description: string;
  materialCare: string;
  isSoldOut?: boolean;
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sheets',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/sheets1/600/600',
    category: 'Bed',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent fringilla tincidunt tellus sit amet tempor. Integer aliquet risus vel ultrices faucibus.',
    materialCare: 'Machine wash cold, tumble dry low. Do not bleach.',
    discount: 30,
  },
  {
    id: '2',
    name: 'Blankets and throws',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/blanket1/600/600',
    category: 'Bed',
    description: 'Cozy blankets for chilly nights.',
    materialCare: 'Hand wash recommended.',
  },
  {
    id: '3',
    name: 'Pillows',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/pillow1/600/600',
    category: 'Bed',
    description: 'Soft and supportive pillows for a better sleep.',
    materialCare: 'Spot clean only.',
    discount: 30,
    isSoldOut: true,
  },
  {
    id: '4',
    name: 'Comforters and duvets',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/duvet1/600/600',
    category: 'Bed',
    description: 'Luxurious comforters for ultimate warmth.',
    materialCare: 'Dry clean only.',
  },
  {
    id: '5',
    name: 'Towels',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/towel1/600/600',
    category: 'Bath',
    description: 'Absorbent and soft towels for your bathroom.',
    materialCare: 'Machine wash warm.',
    discount: 30,
  },
  {
    id: '6',
    name: 'Mattress protectors',
    priceMin: 75000,
    priceMax: 177000,
    image: 'https://picsum.photos/seed/mattress1/600/600',
    category: 'Bed',
    description: 'Protect your mattress from spills and allergens.',
    materialCare: 'Machine wash cold.',
  },
];

export const CATEGORIES: Category[] = [
  { id: 'bath', name: 'Bath', image: 'https://picsum.photos/seed/bath-cat/400/400' },
  { id: 'bed', name: 'Bed', image: 'https://picsum.photos/seed/bed-cat/400/400' },
  { id: 'fragrances', name: 'Fragrances', image: 'https://picsum.photos/seed/fragrance-cat/400/400' },
  { id: 'home-essentials', name: 'Home Essentials', image: 'https://picsum.photos/seed/home-cat/400/400' },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah J.',
    text: "Absolutely Love This Bedding Set! I recently purchased this bedding set and I couldn't be happier. The fabric is incredibly soft and breathable, making it perfect for a comfortable night's sleep. The colors are just as vibrant as shown online, and it really adds a cozy, stylish touch to my bedroom. It washed well with no fading or shrinkage. Great quality for the price — highly recommend!",
    rating: 4,
  },
];
