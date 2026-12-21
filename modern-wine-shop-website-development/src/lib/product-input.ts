import { parseBRLToCents, slugify } from "@/lib/format";

export type ProductInput = {
  title: string;
  slug: string;
  description: string;
  categoryId: number | null;
  priceCents: number;
  compareAtCents: number | null;
  wholesaleCents: number | null;
  imageUrl: string;
  gallery: string[];
  featured: boolean;
  active: boolean;
  badge: string;
};

function toCents(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value > 0 ? Math.round(value) : null;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const asNumber = Number(trimmed.replace(",", "."));
    if (Number.isFinite(asNumber) && /^\d+([.,]\d+)?$/.test(trimmed)) {
      return Math.round(asNumber * 100);
    }
    return parseBRLToCents(trimmed);
  }
  return null;
}

export function parseProductInput(body: Record<string, unknown>): {
  data?: ProductInput;
  error?: string;
} {
  const title = String(body?.title ?? "").trim();
  if (!title) return { error: "Informe o nome do produto." };

  const retail =
    toCents(body?.priceCents) ?? toCents(body?.price);
  if (!retail || retail <= 0) {
    return { error: "Informe um preço de venda válido (ex: 49,90)." };
  }

  const categoryRaw = body?.categoryId;
  let categoryId: number | null = null;
  if (categoryRaw !== null && categoryRaw !== undefined && categoryRaw !== "") {
    const n = Number(categoryRaw);
    if (Number.isInteger(n) && n > 0) categoryId = n;
  }

  const imageUrl = String(body?.imageUrl ?? "").trim();
  const galleryRaw = Array.isArray(body?.gallery)
    ? body.gallery
    : imageUrl
      ? [imageUrl]
      : [];
  const gallery = Array.from(
    new Set(
      galleryRaw
        .map((u) => String(u ?? "").trim())
        .filter((u) => u.length > 0),
    ),
  ).slice(0, 6);

  const slugBase = slugify(title) || `produto-${Date.now()}`;
  const suffix = Math.random().toString(36).slice(2, 7);

  return {
    data: {
      title,
      slug: `${slugBase}-${suffix}`,
      description: String(body?.description ?? "").trim(),
      categoryId,
      priceCents: retail,
      compareAtCents: toCents(body?.compareAtCents) ?? toCents(body?.compareAtPrice),
      wholesaleCents: toCents(body?.wholesaleCents) ?? toCents(body?.wholesalePrice),
      imageUrl,
      gallery,
      featured: body?.featured === true || body?.featured === "true",
      active: body?.active !== false && body?.active !== "false",
      badge: String(body?.badge ?? "").trim().slice(0, 40),
    },
  };
}
