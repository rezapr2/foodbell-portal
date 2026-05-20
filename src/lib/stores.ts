import { Store, Coordinates, StoreWithDistance } from "@/types";

export const STORES: Store[] = [
  {
    id: "1",
    slug: "bella-pizza",
    name: "Bella Pizza",
    category: "Pizza",
    description: "Authentic Neapolitan pizza made with imported ingredients",
    address: "12 High Street",
    postcode: "EC1A 1BB",
    lat: 51.5196,
    lng: -0.1023,
    rating: 4.7,
    reviewCount: 342,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=100&q=80",
    storeUrl: "https://foodbell.com/store/bella-pizza",
    isOpen: true,
    offers: [
      { id: "o1", label: "20% off", description: "20% off your first order", discount: "20%" },
      { id: "o2", label: "Free delivery", description: "Free delivery on orders over £20", discount: "Free delivery" },
    ],
  },
  {
    id: "2",
    slug: "spice-garden",
    name: "Spice Garden",
    category: "Indian",
    description: "Rich curries and tandoori dishes from North India",
    address: "45 Brick Lane",
    postcode: "E1 6RF",
    lat: 51.5205,
    lng: -0.0714,
    rating: 4.5,
    reviewCount: 518,
    deliveryTime: "30-45 min",
    deliveryFee: 0,
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=100&q=80",
    storeUrl: "https://foodbell.com/store/spice-garden",
    isOpen: true,
    offers: [
      { id: "o3", label: "Free delivery", description: "Always free delivery", discount: "Free delivery" },
      { id: "o4", label: "2 for 1", description: "Two starters for the price of one", discount: "2 for 1" },
    ],
  },
  {
    id: "3",
    slug: "sushi-koi",
    name: "Sushi Koi",
    category: "Japanese",
    description: "Premium sushi and Japanese cuisine crafted daily",
    address: "8 Soho Square",
    postcode: "W1D 3QN",
    lat: 51.5145,
    lng: -0.1306,
    rating: 4.8,
    reviewCount: 289,
    deliveryTime: "35-50 min",
    deliveryFee: 2.99,
    minOrder: 20,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100&q=80",
    storeUrl: "https://foodbell.com/store/sushi-koi",
    isOpen: true,
    offers: [
      { id: "o5", label: "15% off", description: "15% off orders over £30", discount: "15%" },
    ],
  },
  {
    id: "4",
    slug: "the-burger-lab",
    name: "The Burger Lab",
    category: "Burgers",
    description: "Smash burgers and loaded fries with craft sauces",
    address: "22 Camden High Street",
    postcode: "NW1 7JE",
    lat: 51.5392,
    lng: -0.1426,
    rating: 4.6,
    reviewCount: 721,
    deliveryTime: "15-25 min",
    deliveryFee: 1.49,
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&q=80",
    storeUrl: "https://foodbell.com/store/the-burger-lab",
    isOpen: true,
    offers: [
      { id: "o6", label: "Combo deal", description: "Burger + fries + drink for £14.99", discount: "Combo" },
      { id: "o7", label: "Free delivery", description: "Free delivery on orders over £15", discount: "Free delivery" },
    ],
  },
  {
    id: "5",
    slug: "green-bowl",
    name: "Green Bowl",
    category: "Healthy",
    description: "Nourishing bowls, salads and wraps made fresh daily",
    address: "3 Shoreditch High Street",
    postcode: "E1 6JE",
    lat: 51.5236,
    lng: -0.0775,
    rating: 4.4,
    reviewCount: 193,
    deliveryTime: "20-35 min",
    deliveryFee: 0,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&q=80",
    storeUrl: "https://foodbell.com/store/green-bowl",
    isOpen: false,
    offers: [
      { id: "o8", label: "Free delivery", description: "Always free delivery", discount: "Free delivery" },
    ],
  },
  {
    id: "6",
    slug: "taco-fiesta",
    name: "Taco Fiesta",
    category: "Mexican",
    description: "Street-style tacos, burritos and nachos loaded with flavour",
    address: "67 Portobello Road",
    postcode: "W11 2QB",
    lat: 51.5124,
    lng: -0.2045,
    rating: 4.3,
    reviewCount: 447,
    deliveryTime: "25-40 min",
    deliveryFee: 1.99,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    logo: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=100&q=80",
    storeUrl: "https://foodbell.com/store/taco-fiesta",
    isOpen: true,
    offers: [
      { id: "o9", label: "3 tacos £9", description: "Any 3 tacos for £9", discount: "Bundle deal" },
    ],
  },
];

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function haversineDistance(a: Coordinates, b: Coordinates): number {
  const R = 3958.8;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const x =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export function getStoresSortedByDistance(coords: Coordinates): StoreWithDistance[] {
  return STORES.map((store) => ({
    ...store,
    distanceMiles: haversineDistance(coords, { lat: store.lat, lng: store.lng }),
  })).sort((a, b) => (a.distanceMiles ?? 0) - (b.distanceMiles ?? 0));
}

export function getStoreBySlug(slug: string): Store | undefined {
  return STORES.find((s) => s.slug === slug);
}

const POSTCODE_COORDS: Record<string, Coordinates> = {
  EC1: { lat: 51.5196, lng: -0.1023 },
  EC2: { lat: 51.5155, lng: -0.0922 },
  EC3: { lat: 51.5107, lng: -0.0841 },
  EC4: { lat: 51.5138, lng: -0.1003 },
  WC1: { lat: 51.5224, lng: -0.1227 },
  WC2: { lat: 51.5116, lng: -0.1235 },
  E1: { lat: 51.5161, lng: -0.0685 },
  W1: { lat: 51.5145, lng: -0.1447 },
  W11: { lat: 51.5124, lng: -0.2045 },
  SW1: { lat: 51.498, lng: -0.1337 },
  N1: { lat: 51.5362, lng: -0.103 },
  NW1: { lat: 51.5392, lng: -0.1426 },
  SE1: { lat: 51.5027, lng: -0.0877 },
};

export function postcodeToCoords(postcode: string): Coordinates | null {
  const clean = postcode.trim().toUpperCase().replace(/\s+/g, "");
  for (let len = 4; len >= 2; len--) {
    const key = clean.slice(0, len);
    if (POSTCODE_COORDS[key]) return POSTCODE_COORDS[key];
  }
  return null;
}
