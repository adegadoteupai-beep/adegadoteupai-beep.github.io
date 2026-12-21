import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  sortOrder: integer("sort_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type OrderItem = {
  productId: number;
  title: string;
  quantity: number;
  priceCents: number;
};

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  categoryId: integer("category_id").references(() => categories.id, {
    onDelete: "set null",
  }),
  priceCents: integer("price_cents").notNull(),
  compareAtCents: integer("compare_at_cents"),
  wholesaleCents: integer("wholesale_cents"),
  imageUrl: text("image_url").notNull().default(""),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  active: boolean("active").notNull().default(true),
  badge: text("badge").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const storeSettings = pgTable("store_settings", {
  id: serial("id").primaryKey(),
  storeName: text("store_name").notNull().default("Adega do Teu Pai"),
  tagline: text("tagline").notNull().default(""),
  intro: text("intro").notNull().default(""),
  whatsapp: text("whatsapp").notNull().default("(21) 35846-795"),
  whatsappMessage: text("whatsapp_message")
    .notNull()
    .default("Olá! Vim pelo site da Adega do Teu Pai e gostaria de saber mais."),
  address: text("address").notNull().default("Rua Princesa Cristina, 18"),
  neighborhood: text("neighborhood").notNull().default("Vila Nova"),
  city: text("city").notNull().default("Nova Iguaçu"),
  state: text("state").notNull().default("RJ"),
  cep: text("cep").notNull().default("26225-730"),
  reference: text("reference").notNull().default("No final da marques rollo"),
  hours: text("hours").notNull().default("Seg a Sáb: 08:00 às 19:00"),
  pixKey: text("pix_key").notNull().default("68.156.346/0001-17"),
  logoUrl: text("logo_url").notNull().default("/images/logo-original.jpg"),
  bannerUrl: text("banner_url").notNull().default("/images/banner-original.jpg"),
  deliveryInfo: text("delivery_info")
    .notNull()
    .default("Retirada grátis na loja · Delivery com taxa a combinarmos no WhatsApp"),
  adminPasswordHash: text("admin_password_hash").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const media = pgTable("media", {
  id: text("id").primaryKey(),
  mimeType: text("mime_type").notNull(),
  dataBase64: text("data_base64").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull().default(""),
  fulfillment: text("fulfillment").notNull().default("retirada"),
  address: text("address").notNull().default(""),
  notes: text("notes").notNull().default(""),
  items: jsonb("items").$type<OrderItem[]>().notNull().default([]),
  subtotalCents: integer("subtotal_cents").notNull().default(0),
  status: text("status").notNull().default("novo"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type StoreSettings = typeof storeSettings.$inferSelect;
export type Order = typeof orders.$inferSelect;
