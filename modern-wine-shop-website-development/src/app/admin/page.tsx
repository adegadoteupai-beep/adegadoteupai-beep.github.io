import { redirect } from "next/navigation";
import { AdminPanel, type AdminOrder } from "@/components/admin-panel";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllCategories, getAllProducts, getOrders, getSettings } from "@/lib/store";
import type { PublicSettings, StoreCategory, StoreProduct } from "@/components/types";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const [settingsRow, categoryRows, productRows, orderRows] = await Promise.all([
    getSettings(),
    getAllCategories(),
    getAllProducts(),
    getOrders(),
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

  const orders: AdminOrder[] = orderRows.map((o) => ({
    ...o,
    createdAt: o.createdAt.toISOString(),
  }));

  return (
    <AdminPanel
      settings={settings}
      categories={categories}
      products={products}
      orders={orders}
    />
  );
}
