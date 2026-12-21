export type StoreProduct = {
  id: number;
  slug: string;
  title: string;
  description: string;
  categoryId: number | null;
  categoryName: string | null;
  categorySlug: string | null;
  priceCents: number;
  compareAtCents: number | null;
  wholesaleCents: number | null;
  imageUrl: string;
  gallery: string[];
  featured: boolean;
  active: boolean;
  badge: string;
};

export type StoreCategory = {
  id: number;
  name: string;
  slug: string;
  sortOrder: number;
  active: boolean;
};

export type PublicSettings = {
  storeName: string;
  tagline: string;
  intro: string;
  whatsapp: string;
  whatsappMessage: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  reference: string;
  hours: string;
  pixKey: string;
  logoUrl: string;
  bannerUrl: string;
  deliveryInfo: string;
};
