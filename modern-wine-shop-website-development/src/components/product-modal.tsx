"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { StoreProduct, PublicSettings } from "@/components/types";
import { ProductImage, WhatsappIcon } from "@/components/icons";
import { buildWhatsappUrl, formatBRL } from "@/lib/format";
import { useCart } from "@/components/cart-context";

export function ProductModal({
  product,
  settings,
  onClose,
}: {
  product: StoreProduct | null;
  settings: PublicSettings;
  onClose: () => void;
}) {
  const { add, setIsOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setQuantity(1);
    setActiveImage(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : product.imageUrl
        ? [product.imageUrl]
        : [];

  const inquiryUrl = buildWhatsappUrl(
    settings.whatsapp,
    `Olá, ${settings.storeName}! Gostaria de saber mais sobre "${product.title}" (${formatBRL(product.priceCents)}). Tem disponível?`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div
        className="animate-pop-in relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-cream shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-wine hover:text-cream"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col gap-3 bg-sand p-4 sm:p-5">
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white">
            <ProductImage
              src={gallery[activeImage] || ""}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {gallery.map((url, index) => (
                <button
                  key={`${url}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === index
                      ? "border-wine"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <ProductImage
                    src={url}
                    alt={`${product.title} foto ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-5 sm:p-7">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-sepia">
            {product.categoryName || "Adega do Teu Pai"}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink">
            {product.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-baseline gap-3 border-y border-line py-4">
            <span className="font-display text-3xl font-bold text-wine">
              {formatBRL(product.priceCents)}
            </span>
            {product.compareAtCents && product.compareAtCents > product.priceCents && (
              <span className="text-sm text-muted line-through">
                {formatBRL(product.compareAtCents)}
              </span>
            )}
            {product.wholesaleCents &&
              product.wholesaleCents < product.priceCents && (
                <span className="rounded-full bg-[#f3e5cd] px-2.5 py-1 text-[11px] font-semibold text-[#7a4a24]">
                  No atacado: {formatBRL(product.wholesaleCents)}
                </span>
              )}
          </div>

          <div className="mt-4 flex-1">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Sobre este item
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/85">
              {product.description ||
                "Um item selecionado com carinho pela nossa equipe. Fale com a gente para mais detalhes!"}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-line bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-10 items-center justify-center text-wine hover:bg-sand rounded-l-xl"
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-9 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  className="flex h-11 w-10 items-center justify-center text-wine hover:bg-sand rounded-r-xl"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  add(
                    {
                      productId: product.id,
                      title: product.title,
                      priceCents: product.priceCents,
                      imageUrl: product.imageUrl,
                      categoryName: product.categoryName,
                    },
                    quantity,
                  );
                  onClose();
                  setIsOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-wine px-4 py-3 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-wine-dark active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                Adicionar · {formatBRL(product.priceCents * quantity)}
              </button>
            </div>
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-whats/50 bg-[#eafaf0] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#136c44] transition hover:bg-[#d6f5e2]"
            >
              <WhatsappIcon className="h-4 w-4" />
              Tirar dúvida no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
