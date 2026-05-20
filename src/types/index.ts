export interface Offer {
  id: string;
  label: string;
  description: string;
  discount: string;
}

export interface Store {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  address: string;
  postcode: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  image: string;
  logo: string;
  storeUrl: string;
  offers: Offer[];
  isOpen: boolean;
}

export interface StoreWithDistance extends Store {
  distanceMiles?: number;
}

export interface Coordinates {
  lat: number;
  lng: number;
}
