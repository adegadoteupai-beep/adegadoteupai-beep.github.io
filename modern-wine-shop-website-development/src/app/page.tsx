import { Storefront } from "@/components/storefront";
import { getActiveProducts, getCategories, getSettings } from "@/lib/store";
import type { PublicSettings, StoreCategory, StoreProduct } from "@/components/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settingsRow, categoryRows, productRows] = await Promise.all([
    getSettings(),
    getCategories(),
    getActiveProducts(),
  ]);

  const settings: PublicSettings = {
    storeName: settingsRow.storeName,
    tagline: settingsRow.tagline,
    intro: settingsRow.intro,
    whatsapp: settingsRow.whatsapp,
    whatsappMessage: settingsRow.whatsappMessage,
    address: settingsRow.address,
    neighborhood: settingsRow.neighborhood,
    city: settingsRow.city,
    state: settingsRow.state,
    cep: settingsRow.cep,
    reference: settingsRow.reference,
    hours: settingsRow.hours,
    pixKey: settingsRow.pixKey,
    logoUrl: settingsRow.logoUrl,
    bannerUrl: settingsRow.bannerUrl,
    deliveryInfo: settingsRow.deliveryInfo,
  };

  const categories: StoreCategory[] = categoryRows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    sortOrder: c.sortOrder,
    active: c.active,
  }));

  const products: StoreProduct[] = productRows.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.description,
    categoryId: p.categoryId,
    categoryName: p.categoryName,
    categorySlug: p.categorySlug,
    priceCents: p.priceCents,
    compareAtCents: p.compareAtCents,
    wholesaleCents: p.wholesaleCents,
    imageUrl: p.imageUrl,
    gallery: p.gallery || [],
    featured: p.featured,
    active: p.active,
    badge: p.badge,
  }));

  return (
    <Storefront settings={settings} categories={categories} products={products} />
  );
}
