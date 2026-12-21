"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart-context";
import { ProductImage, WhatsappIcon } from "@/components/icons";
import { buildWhatsappUrl, formatBRL } from "@/lib/format";
import type { PublicSettings } from "@/components/types";

export function CartDrawer({
  settings,
}: {
  settings: PublicSettings;
}) {
  const {
    items,
    count,
    subtotalCents,
    isOpen,
    setIsOpen,
    setQuantity,
    remove,
    clear,
  } = useCart();

  const [fulfillment, setFulfillment] = useState<"retirada" | "delivery">("retirada");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: number; whatsappUrl: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setIsOpen]);

  const genericCartUrl = buildWhatsappUrl(
    settings.whatsapp,
    [
      `Olá, ${settings.storeName}! Gostaria de pedir:`,
      "",
      ...items.map(
        (i) => `• ${i.quantity}x ${i.title} — ${formatBRL(i.priceCents * i.quantity)}`,
      ),
      "",
      `Total dos itens: ${formatBRL(subtotalCents)}`,
    ].join("\n"),
  );

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!customerName.trim()) {
      setError("Informe seu nome para enviarmos o pedido.");
      return;
    }
    if (fulfillment === "delivery" && !address.trim()) {
      setError("Informe o endereço de entrega.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          fulfillment,
          address,
          notes,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Não foi possível registrar o pedido.");
        return;
      }
      setDone({ id: data.order.id, whatsappUrl: data.whatsappUrl });
      clear();
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setError("Falha de conexão. Tente novamente ou fale direto no WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  function closeDrawer() {
    setIsOpen(false);
    window.setTimeout(() => {
      setDone(null);
      setError(null);
    }, 300);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/55 backdrop-blur-[2px]"
      onClick={closeDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Seu carrinho"
    >
      <aside
        className="animate-slide-in-right flex h-full w-full max-w-[460px] flex-col bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-wine/10 text-wine">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold leading-tight">
                Seu carrinho
              </h2>
              <p className="text-xs text-muted">
                {count} {count === 1 ? "item" : "itens"} selecionados
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-sand hover:text-ink"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e7f8ed] text-[#128c7e]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Pedido #{done.id} registrado!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Abrimos o WhatsApp com a lista do seu pedido. Se a conversa não
              abriu automaticamente, clique no botão abaixo para confirmar com a
              adega.
            </p>
            <a
              href={done.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1ebe5d]"
            >
              <WhatsappIcon className="h-5 w-5" />
              Confirmar pedido no WhatsApp
            </a>
            <button
              type="button"
              onClick={closeDrawer}
              className="mt-3 text-sm font-semibold text-wine hover:underline"
            >
              Continuar comprando
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand text-sepia">
              <ShoppingBag className="h-9 w-9" strokeWidth={1.4} />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold">
              Seu carrinho está vazio
            </h3>
            <p className="mt-2 text-sm text-muted">
              Que tal escolher um vinho e um queijo para brindar? A vida é curta
              demais pra beber porcaria!
            </p>
            <button
              type="button"
              onClick={closeDrawer}
              className="mt-6 rounded-xl bg-wine px-6 py-3 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark"
            >
              Explorar catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-3 rounded-2xl border border-line bg-white p-3"
                  >
                    <ProductImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[10px] font-bold uppercase tracking-wider text-sepia">
                        {item.categoryName || "Adega"}
                      </span>
                      <p className="line-clamp-2 font-display text-base font-semibold leading-tight">
                        {item.title}
                      </p>
                      <span className="mt-1 text-sm font-bold text-wine">
                        {formatBRL(item.priceCents * item.quantity)}
                      </span>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-lg border border-line">
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(item.productId, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center text-wine hover:bg-sand rounded-l-lg"
                            aria-label="Diminuir"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(item.productId, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center text-wine hover:bg-sand rounded-r-lg"
                            aria-label="Aumentar"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.productId)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-muted transition hover:bg-red-50 hover:text-red-700"
                          aria-label={`Remover ${item.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form id="checkout-form" onSubmit={handleCheckout} className="mt-6 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    Como você quer receber?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment("retirada")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        fulfillment === "retirada"
                          ? "border-wine bg-wine text-cream"
                          : "border-line bg-white text-ink hover:border-sepia"
                      }`}
                    >
                      Retirar na loja
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        fulfillment === "delivery"
                          ? "border-wine bg-wine text-cream"
                          : "border-line bg-white text-ink hover:border-sepia"
                      }`}
                    >
                      Delivery
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted">
                    {settings.deliveryInfo}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      Seu nome *
                    </label>
                    <input
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Como podemos te chamar?"
                      className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      Seu WhatsApp
                    </label>
                    <input
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(21) 99999-9999"
                      className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                    />
                  </div>
                </div>

                {fulfillment === "delivery" && (
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      Endereço de entrega *
                    </label>
                    <input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número, bairro e ponto de referência"
                      className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                    Observações (opcional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Ex: sem gelo, horário de retirada, troco..."
                    className="mt-1 w-full resize-none rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-wine"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}
              </form>
            </div>

            <div className="border-t border-line bg-white px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted">
                  Total dos itens
                </span>
                <span className="font-display text-2xl font-bold text-wine">
                  {formatBRL(subtotalCents)}
                </span>
              </div>
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1ebe5d] disabled:opacity-60"
              >
                <WhatsappIcon className="h-5 w-5" />
                {submitting ? "Registrando pedido..." : "Enviar pedido pelo WhatsApp"}
                {!submitting && <ArrowRight className="h-4 w-4" />}
              </button>
              <a
                href={genericCartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-[11px] font-semibold text-muted underline-offset-2 hover:text-wine hover:underline"
              >
                Ou enviar mensagem rápida sem preencher o formulário
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
