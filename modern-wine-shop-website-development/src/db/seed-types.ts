export type SeedCategory = {
  name: string;
  slug: string;
  sortOrder: number;
};

export type SeedProduct = {
  slug: string;
  title: string;
  description: string;
  category: string;
  priceCents: number;
  wholesaleCents: number | null;
  imageUrl: string;
  gallery: string[];
  featured: boolean;
  badge: string;
};
