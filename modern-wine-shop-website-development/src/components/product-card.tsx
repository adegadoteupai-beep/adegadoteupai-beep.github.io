"use client";

import { Plus, Eye } from "lucide-react";
import type { StoreProduct } from "@/components/types";
import { ProductImage } from "@/components/icons";
import { formatBRL } from "@/lib/format";
import { useCart } from "@/components/cart-context";

export function ProductCard({
  product,
  onOpen,
}: {
  product: StoreProduct;
  onOpen: (product: StoreProduct) => void;
}) {
  const { add } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-sepia/50 hover:shadow-[0_18px_40px_-18px_rgba(75,27,34,0.25)]">
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative block aspect-square w-full overflow-hidden bg-sand text-left"
        aria-label={`Ver detalhes de ${product.title}`}
      >
        <ProductImage
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
              product.badge === "Seleção do Pai"
                ? "bg-wine text-cream"
                : "bg-[#f6e7cc] text-[#7a4a24]"
            }`}
          >
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-wine opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
          <Eye className="h-4 w-4" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sepia">
          {product.categoryName || "Adega"}
        </span>
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="mt-1 text-left font-display text-[18px] font-semibold leading-snug text-ink transition-colors hover:text-wine"
        >
          {product.title}
        </button>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.description || "Seleção especial da Adega do Teu Pai."}
        </p>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-wine">
              {formatBRL(product.priceCents)}
            </span>
            {product.compareAtCents && product.compareAtCents > product.priceCents && (
              <span className="text-xs text-muted line-through">
                {formatBRL(product.compareAtCents)}
              </span>
            )}
          </div>
          {product.wholesaleCents &&
            product.wholesaleCents < product.priceCents && (
              <p className="mt-0.5 text-[11px] text-sepia">
                Atacado: {formatBRL(product.wholesaleCents)}
              </p>
            )}

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                add({
                  productId: product.id,
                  title: product.title,
                  priceCents: product.priceCents,
                  imageUrl: product.imageUrl,
                  categoryName: product.categoryName,
                })
              }
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-wine px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-wine-dark active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              Adicionar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
