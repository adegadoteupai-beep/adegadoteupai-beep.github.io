import { db } from "@/db";
import { categories, orders, products, storeSettings } from "@/db/schema";
import type { Category, Order, Product, StoreSettings } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { asc, desc, eq } from "drizzle-orm";

export type ProductWithCategory = Product & {
  categoryName: string | null;
  categorySlug: string | null;
};

export async function getSettings(): Promise<StoreSettings> {
  await ensureSeeded();
  const [row] = await db.select().from(storeSettings).limit(1);
  if (!row) throw new Error("Configurações da loja não encontradas");
  return row;
}

export async function getCategories(): Promise<Category[]> {
  await ensureSeeded();
  return db
    .select()
    .from(categories)
    .where(eq(categories.active, true))
    .orderBy(asc(categories.sortOrder), asc(categories.name));
}

export async function getActiveProducts(): Promise<ProductWithCategory[]> {
  await ensureSeeded();
  const rows = await db
    .select({
      product: products,
      categoryName: categories.name,
      categorySlug: categories.slug,
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.active, true))
    .orderBy(desc(products.featured), asc(products.title));

  return rows.map((r) => ({
    ...r.product,
    categoryName: r.categoryName,
    categorySlug: r.categorySlug,
  }));
}

export async function getAllProducts(): Promise<ProductWithCategory[]> {
  await ensureSeeded();
  const rows = await db
    .select({
      product: products,
      categoryName: categories.name,
      categorySlug: categories.slug,
    })
    .from(products)
    .leftJoin(categories, eq(products.categoryId, categories.id))
    .orderBy(desc(products.featured), asc(products.title));

  return rows.map((r) => ({
    ...r.product,
    categoryName: r.categoryName,
    categorySlug: r.categorySlug,
  }));
}

export async function getAllCategories(): Promise<Category[]> {
  await ensureSeeded();
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.name));
}

export async function getOrders(): Promise<Order[]> {
  await ensureSeeded();
  return db.select().from(orders).orderBy(desc(orders.createdAt)).limit(200);
}
