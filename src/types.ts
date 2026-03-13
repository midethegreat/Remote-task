export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'Apartment' | 'Duplex' | 'Penthouse' | 'Studio';
  bedrooms: number;
  bathrooms: number;
  images: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
}

export type AuthMode = 'signin' | 'signup';
