import { db } from "@/db";
import { categories, products, storeSettings } from "@/db/schema";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/db/seed-data";
import { getInitialAdminPassword, hashPassword } from "@/lib/auth";
import { count } from "drizzle-orm";

const globalForSeed = globalThis as typeof globalThis & {
  __adegaSeedPromise?: Promise<void>;
  __adegaSeeded?: boolean;
};

async function runSeed() {
  const [settingsCount] = await db.select({ total: count() }).from(storeSettings);
  if (settingsCount.total === 0) {
    await db.insert(storeSettings).values({
      storeName: "Adega do Teu Pai",
      tagline:
        "O lugar onde o nome é zoeira, mas o vinho é sério, pq a vida é curta demais pra beber e comer porcaria.",
      intro:
        "Desde Nova Iguaçu, selecionamos vinhos portugueses, argentinos e brasileiros, queijos artesanais, embutidos e petiscos para transformar qualquer encontro em um bom motivo para brindar.",
      whatsapp: "(21) 35846-795",
      whatsappMessage:
        "Olá! Vim pelo site da Adega do Teu Pai e gostaria de fazer um pedido.",
      address: "Rua Princesa Cristina, 18",
      neighborhood: "Vila Nova",
      city: "Nova Iguaçu",
      state: "RJ",
      cep: "26225-730",
      reference: "No final da marques rollo",
      hours: "Qua a Seg: 08:00 às 20:00 · Ter: fechado",
      pixKey: "68.156.346/0001-17",
      logoUrl: "/images/logo-original.jpg",
      bannerUrl: "/images/banner-original.jpg",
      deliveryInfo:
        "Retirada grátis na loja · Delivery em Nova Iguaçu com taxa a partir de R$ 10,00 (confirmada no WhatsApp)",
      adminPasswordHash: hashPassword(getInitialAdminPassword()),
    });
  }

  const [categoryCount] = await db.select({ total: count() }).from(categories);
  if (categoryCount.total > 0) return;

  await db.transaction(async (tx) => {
    const insertedCats = await tx
      .insert(categories)
      .values(SEED_CATEGORIES)
      .returning({ id: categories.id, slug: categories.slug });
    const catBySlug = new Map(insertedCats.map((c) => [c.slug, c.id]));

    const rows = SEED_PRODUCTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      categoryId: catBySlug.get(
        p.category
          .normalize("NFKD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      ) ?? null,
      priceCents: p.priceCents,
      wholesaleCents: p.wholesaleCents,
      imageUrl: p.imageUrl,
      gallery: p.gallery,
      featured: p.featured,
      badge: p.badge,
      active: true,
    }));

    for (let i = 0; i < rows.length; i += 50) {
      await tx.insert(products).values(rows.slice(i, i + 50));
    }
  });
}

export async function ensureSeeded(): Promise<void> {
  if (globalForSeed.__adegaSeeded) return;
  if (!globalForSeed.__adegaSeedPromise) {
    globalForSeed.__adegaSeedPromise = runSeed()
      .then(() => {
        globalForSeed.__adegaSeeded = true;
      })
      .catch((err) => {
        globalForSeed.__adegaSeedPromise = undefined;
        throw err;
      });
  }
  return globalForSeed.__adegaSeedPromise;
}
