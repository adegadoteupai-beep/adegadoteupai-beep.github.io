"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  Menu,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Truck,
  X,
} from "lucide-react";
import { CartProvider, useCart } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { ProductModal } from "@/components/product-modal";
import { ProductCard } from "@/components/product-card";
import { ProductImage, WhatsappIcon } from "@/components/icons";
import { buildWhatsappUrl, formatBRL } from "@/lib/format";
import type { PublicSettings, StoreCategory, StoreProduct } from "@/components/types";

function StorefrontInner({
  settings,
  categories,
  products,
}: {
  settings: PublicSettings;
  categories: StoreCategory[];
  products: StoreProduct[];
}) {
  const { add, count, setIsOpen, toast, showToast } = useCart();
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(24);
  const [activeProduct, setActiveProduct] = useState<StoreProduct | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const catalogRef = useRef<HTMLElement>(null);

  const generalWhatsapp = buildWhatsappUrl(
    settings.whatsapp,
    settings.whatsappMessage,
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      const key = p.categorySlug || "outros";
      map.set(key, (map.get(key) || 0) + 1);
    }
    return map;
  }, [products]);

  const normalized = (text: string) =>
    text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const filtered = useMemo(() => {
    const q = normalized(search.trim());
    const list = products.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (!q) return true;
      return normalized(
        `${p.title} ${p.description} ${p.categoryName || ""}`,
      ).includes(q);
    });
    if (sort === "price-asc") list.sort((a, b) => a.priceCents - b.priceCents);
    else if (sort === "price-desc")
      list.sort((a, b) => b.priceCents - a.priceCents);
    else if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
    else list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title, "pt-BR"));
    return list;
  }, [products, category, search, sort]);

  const featured = useMemo(
    () => products.filter((p) => p.featured).slice(0, 8),
    [products],
  );

  function jumpToCatalog(slug = "all") {
    setCategory(slug);
    setVisible(24);
    setMobileMenu(false);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateFilter(fn: () => void) {
    fn();
    setVisible(24);
  }

  function findByTitle(fragment: string, fallbackCategory?: string): StoreProduct | undefined {
    return (
      products.find((p) =>
        normalized(p.title).includes(normalized(fragment)),
      ) ||
      products.find((p) => p.categorySlug === fallbackCategory)
    );
  }

  const pairings = useMemo(() => {
    const raw = [
      {
        label: "Clássico português",
        title: "Tinto encorpado + Queijo de ovelha",
        note: "Um Dão ou Douro com um queijo curado amanteigado: combinação que nunca erra.",
        first: findByTitle("Pinta Negra Reserva", "vinho-tinto"),
        second: findByTitle("Queijo de ovelha meia cura", "queijo-de-ovelha"),
      },
      {
        label: "Para brindar",
        title: "Espumante + Bolinho de bacalhau",
        note: "Borbulhas e petiscos crocantes para começar a noite com a cara da adega.",
        first: findByTitle("Espumante Gatao", "espumante"),
        second: findByTitle("Bolinho de bacalhau", "congelados"),
      },
      {
        label: "Final doce",
        title: "Vinho do Porto + Doce de leite",
        note: "O Porto Ruby com um doce cremoso encerra a mesa do jeito certo.",
        first: findByTitle("Vinho do porto Ruby", "vinho-do-porto"),
        second: findByTitle("Doce doce de leite", "doces"),
      },
    ];
    return raw.filter(
      (p): p is typeof p & { first: StoreProduct; second: StoreProduct } =>
        Boolean(p.first && p.second),
    );
  }, [products]);

  function addPair(first: StoreProduct, second: StoreProduct) {
    for (const p of [first, second]) {
      add({
        productId: p.id,
        title: p.title,
        priceCents: p.priceCents,
        imageUrl: p.imageUrl,
        categoryName: p.categoryName,
      });
    }
    setIsOpen(true);
  }

  async function copyPix() {
    try {
      await navigator.clipboard.writeText(settings.pixKey);
      showToast("Chave Pix copiada!");
    } catch {
      showToast(`Chave Pix: ${settings.pixKey}`);
    }
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${settings.address}, ${settings.neighborhood}, ${settings.city} - ${settings.state}`,
  )}`;

  return (
    <div className="min-h-screen bg-cream">
      {/* Top announcement bar */}
      <div className="bg-ink text-cream/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sepia" />
              {settings.address} · {settings.neighborhood}, {settings.city}/{settings.state}
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-sepia" />
              {settings.hours}
            </span>
          </div>
          <a
            href={generalWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#8ee9ac] hover:underline"
          >
            <WhatsappIcon className="h-3.5 w-3.5" />
            Peça pelo WhatsApp
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setMobileMenu(false)}>
            <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-sepia/50 bg-sand shadow-sm">
              <ProductImage
                src={settings.logoUrl}
                alt={settings.storeName}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {settings.storeName}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-sepia sm:block">
                Vinhos · Queijos · Frios
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-ink/80 lg:flex">
            <button type="button" onClick={() => jumpToCatalog("all")} className="hover:text-wine">
              Catálogo
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById("selecao")?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-wine"
            >
              Seleção do Pai
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById("combinações")?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-wine"
            >
              Combinações
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-wine"
            >
              Sobre
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                jumpToCatalog(category);
              }}
              className="relative hidden w-56 xl:block"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisible(24);
                }}
                placeholder="Buscar vinho, queijo..."
                className="w-full rounded-full border border-line bg-white py-2 pl-9 pr-3 text-xs outline-none transition focus:border-wine"
              />
            </form>

            <a
              href={generalWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#25d366] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1ebe5d] sm:inline-flex"
            >
              <WhatsappIcon className="h-4 w-4" />
              Falar agora
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative flex h-11 items-center gap-2 rounded-full bg-wine px-3.5 text-cream transition hover:bg-wine-dark"
              aria-label="Abrir carrinho"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden text-xs font-bold sm:inline">Carrinho</span>
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sepia px-1 text-[10px] font-bold text-white shadow">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink lg:hidden"
              aria-label="Menu"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-line bg-cream px-4 pb-5 pt-3 lg:hidden">
            <form onSubmit={(e) => { e.preventDefault(); jumpToCatalog(category); }} className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setVisible(24); }}
                placeholder="Buscar vinho, queijo..."
                className="w-full rounded-full border border-line bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-wine"
              />
            </form>
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <button type="button" onClick={() => jumpToCatalog("all")} className="rounded-xl bg-white px-4 py-2.5 text-left hover:bg-sand">Catálogo completo</button>
              <button type="button" onClick={() => { setMobileMenu(false); document.getElementById("selecao")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl bg-white px-4 py-2.5 text-left hover:bg-sand">Seleção do Pai</button>
              <button type="button" onClick={() => { setMobileMenu(false); document.getElementById("combinações")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl bg-white px-4 py-2.5 text-left hover:bg-sand">Combinações</button>
              <button type="button" onClick={() => { setMobileMenu(false); document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl bg-white px-4 py-2.5 text-left hover:bg-sand">Sobre & Endereço</button>
              <a href={generalWhatsapp} target="_blank" rel="noopener noreferrer" className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-2.5 text-white">Falar no WhatsApp</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2b1711] text-cream">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-wine/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-sepia/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-sepia/40 bg-sepia/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e9c79a]">
              <Sparkles className="h-3.5 w-3.5" />
              {settings.city} · {settings.state} · Vinhos & Frios
            </div>
            <h1 className="mt-5 font-display text-[42px] font-semibold leading-[1.05] sm:text-6xl lg:text-[68px]">
              O nome é zoeira.
              <br />
              <span className="italic text-[#e9c79a]">O vinho é sério.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {settings.tagline}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/60">
              Mais de {products.length} itens selecionados a dedo: vinhos
              portugueses, argentinos e brasileiros, queijos artesanais,
              defumados, azeites e petiscos. Do nosso balcão para a sua mesa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => jumpToCatalog("all")}
                className="inline-flex items-center gap-2 rounded-full bg-[#e9c79a] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-ink shadow-lg transition hover:bg-white active:scale-[0.98]"
              >
                Explorar catálogo
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={generalWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25d366]/60 bg-[#25d366]/15 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#9cf0b9] transition hover:bg-[#25d366] hover:text-white"
              >
                <WhatsappIcon className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-cream/15 pt-6 text-xs text-cream/75">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#e9c79a] text-[#e9c79a]" />
                <strong className="text-cream">5,0</strong> (28 avaliações)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Store className="h-4 w-4 text-[#e9c79a]" />
                520+ pedidos atendidos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#e9c79a]" />
                Retirada e delivery
              </span>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.12s" }}>
            <div className="relative overflow-hidden rounded-[28px] border border-sepia/30 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.75)]">
              <ProductImage
                src={settings.bannerUrl}
                alt="Queijos, embutidos e vinhos da Adega do Teu Pai"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-ink/70 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9c79a]">
                    Direto do balcão
                  </p>
                  <p className="font-display text-lg font-semibold">
                    Queijo bom, vinho melhor
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToCatalog("queijo-de-vaca")}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9c79a] text-ink transition hover:scale-105"
                  aria-label="Ver queijos"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="absolute -left-5 -top-5 hidden h-24 w-24 overflow-hidden rounded-full border-4 border-[#2b1711] bg-sand shadow-xl sm:block">
              <ProductImage
                src={settings.logoUrl}
                alt="Selo Adega do Teu Pai"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust band */}
      <div className="border-b border-line bg-sand/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a4a24] sm:px-6">
          <span>Vinhos Portugueses</span>
          <span className="hidden h-1 w-1 rounded-full bg-sepia sm:block" />
          <span>Malbec Argentino</span>
          <span className="hidden h-1 w-1 rounded-full bg-sepia sm:block" />
          <span>Queijos Artesanais</span>
          <span className="hidden h-1 w-1 rounded-full bg-sepia sm:block" />
          <span>Defumados & Azeites</span>
          <span className="hidden h-1 w-1 rounded-full bg-sepia sm:block" />
          <span>Varejo & Atacado</span>
        </div>
      </div>

      {/* Featured */}
      <section id="selecao" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sepia">
              Curadoria da casa
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              A seleção do Pai
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Os favoritos de quem sabe escolher — sem frescura, só coisa boa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => jumpToCatalog("all")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-wine hover:underline"
          >
            Ver tudo no catálogo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={setActiveProduct}
            />
          ))}
        </div>
      </section>

      {/* Pairings */}
      {pairings.length > 0 && (
        <section id="combinações" className="paper-grain border-y border-line bg-sand/60 py-14 lg:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sepia">
                Harmonização sem complicação
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Combinações que funcionam
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
                Já separamos o par perfeito. É só adicionar a dupla e brindar.
              </p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {pairings.map((pair) => (
                <div
                  key={pair.title}
                  className="flex flex-col rounded-3xl border border-line bg-cream p-5 shadow-sm transition hover:shadow-lg"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sepia">
                    {pair.label}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug">
                    {pair.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pair.note}
                  </p>
                  <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white p-2">
                    <ProductImage
                      src={pair.first.imageUrl}
                      alt={pair.first.title}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">{pair.first.title}</p>
                      <p className="text-xs text-wine">{formatBRL(pair.first.priceCents)}</p>
                    </div>
                    <span className="font-display text-lg text-sepia">+</span>
                    <ProductImage
                      src={pair.second.imageUrl}
                      alt={pair.second.title}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                  </div>
                  <p className="mt-2 truncate text-xs text-muted">
                    + {pair.second.title} ({formatBRL(pair.second.priceCents)})
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-muted">
                        Dupla por
                      </span>
                      <span className="font-display text-2xl font-bold text-wine">
                        {formatBRL(pair.first.priceCents + pair.second.priceCents)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addPair(pair.first, pair.second)}
                      className="rounded-xl bg-wine px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-cream transition hover:bg-wine-dark active:scale-[0.98]"
                    >
                      Adicionar dupla
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Catalog */}
      <section id="catalogo" ref={catalogRef} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sepia">
              Tudo à venda
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Nosso catálogo
            </h2>
          </div>
          <p className="text-sm text-muted">
            <strong className="text-ink">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
          </p>
        </div>

        {/* Search + sort */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => updateFilter(() => setSearch(e.target.value))}
              placeholder="O que você procura? Ex: Malbec, feta, espumante..."
              className="w-full rounded-2xl border border-line bg-white py-3.5 pl-11 pr-10 text-sm outline-none transition focus:border-wine"
            />
            {search && (
              <button
                type="button"
                onClick={() => updateFilter(() => setSearch(""))}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-sand hover:text-ink"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="relative sm:w-56">
            <select
              value={sort}
              onChange={(e) => updateFilter(() => setSort(e.target.value))}
              aria-label="Ordenar produtos"
              className="w-full appearance-none rounded-2xl border border-line bg-white py-3.5 pl-4 pr-10 text-sm font-medium outline-none focus:border-wine"
            >
              <option value="featured">Destaques primeiro</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="name">Nome A–Z</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        {/* Category chips */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            type="button"
            onClick={() => updateFilter(() => setCategory("all"))}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
              category === "all"
                ? "border-wine bg-wine text-cream"
                : "border-line bg-white text-ink hover:border-sepia"
            }`}
          >
            Todos ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter(() => setCategory(cat.slug))}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                category === cat.slug
                  ? "border-wine bg-wine text-cream"
                  : "border-line bg-white text-ink hover:border-sepia"
              }`}
            >
              {cat.name} ({categoryCounts.get(cat.slug) || 0})
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-line bg-white py-16 text-center">
            <Search className="mx-auto h-9 w-9 text-sepia" />
            <h3 className="mt-4 font-display text-2xl font-semibold">
              Nada encontrado por aqui
            </h3>
            <p className="mt-2 text-sm text-muted">
              Tente outro termo ou limpe os filtros para ver todo o catálogo.
            </p>
            <button
              type="button"
              onClick={() => updateFilter(() => { setCategory("all"); setSearch(""); })}
              className="mt-5 rounded-xl bg-wine px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {filtered.slice(0, visible).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={setActiveProduct}
                />
              ))}
            </div>
            {visible < filtered.length && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs text-muted">
                  Mostrando {Math.min(visible, filtered.length)} de {filtered.length} produtos
                </p>
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + 24)}
                  className="rounded-full border border-wine px-7 py-3 text-xs font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-cream"
                >
                  Carregar mais produtos
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* About / Location */}
      <section id="sobre" className="border-t border-line bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-sand p-8 paper-grain sm:p-12">
            <div className="mx-auto h-52 w-52 overflow-hidden rounded-full border-[6px] border-cream shadow-xl">
              <ProductImage
                src={settings.logoUrl}
                alt={settings.storeName}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center gap-1 text-wine">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-display text-xl font-semibold">5,0 de avaliação</p>
              <p className="text-xs text-muted">28 avaliações · 520+ pedidos atendidos</p>
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sepia">
              Sobre a adega
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Tradição, bom papo e nada de porcaria na mesa
            </h2>
            <blockquote className="mt-5 border-l-2 border-wine pl-4 font-display text-lg italic leading-relaxed text-wine">
              “{settings.tagline}”
            </blockquote>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {settings.intro}
            </p>

            <div className="mt-7 space-y-3 rounded-2xl border border-line bg-cream p-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wine" />
                <div>
                  <p className="font-semibold">{settings.address}</p>
                  <p className="text-xs text-muted">
                    {settings.neighborhood} · {settings.city}/{settings.state} · CEP {settings.cep}
                    {settings.reference ? ` · ${settings.reference}` : ""}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-wine" />
                <p className="text-xs text-muted">{settings.hours}</p>
              </div>
              <div className="flex items-start gap-3">
                <Copy className="mt-0.5 h-4 w-4 shrink-0 text-wine" />
                <div className="flex-1">
                  <p className="text-xs text-muted">Chave Pix: {settings.pixKey}</p>
                  <button
                    type="button"
                    onClick={copyPix}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-wine hover:underline"
                  >
                    <Check className="h-3 w-3" />
                    Copiar chave Pix
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={generalWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1ebe5d]"
              >
                <WhatsappIcon className="h-4 w-4" />
                Falar com a adega
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-wine px-5 py-3 text-xs font-bold uppercase tracking-wider text-wine transition hover:bg-wine hover:text-cream"
              >
                <MapPin className="h-4 w-4" />
                Como chegar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-wine-dark text-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Bateu a vontade de brindar?
            </h2>
            <p className="mt-2 text-sm text-cream/75">
              Monte seu pedido aqui ou chame a gente no WhatsApp. A gente
              separa tudo com carinho.
            </p>
          </div>
          <a
            href={generalWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25d366] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#1ebe5d]"
          >
            <WhatsappIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-cream/75">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-sepia/50">
                <ProductImage src={settings.logoUrl} alt={settings.storeName} className="h-full w-full object-cover" />
              </div>
              <span className="font-display text-xl font-bold text-cream">
                {settings.storeName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-cream/60">
              {settings.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9c79a]">
              Contato & Endereço
            </h3>
            <p className="mt-3 text-xs leading-relaxed">
              {settings.address} · {settings.neighborhood}
              <br />
              {settings.city}/{settings.state} · CEP {settings.cep}
              <br />
              WhatsApp: {settings.whatsapp}
              <br />
              {settings.hours}
            </p>
            <a
              href={generalWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8ee9ac] hover:underline"
            >
              <WhatsappIcon className="h-3.5 w-3.5" />
              Abrir conversa
            </a>
          </div>
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9c79a]">
              Navegação
            </h3>
            <div className="mt-3 flex flex-col items-start gap-2 text-xs">
              <button type="button" onClick={() => jumpToCatalog("all")} className="hover:text-cream">Catálogo completo</button>
              <button type="button" onClick={() => jumpToCatalog("vinho-tinto")} className="hover:text-cream">Vinhos tintos</button>
              <button type="button" onClick={() => jumpToCatalog("queijo-de-vaca")} className="hover:text-cream">Queijos</button>
              <button type="button" onClick={() => jumpToCatalog("espumante")} className="hover:text-cream">Espumantes</button>
              <Link href="/admin" className="mt-2 inline-flex items-center gap-1.5 text-cream/60 hover:text-cream">
                <Shield className="h-3.5 w-3.5" />
                Área do Administrador
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10 py-4 text-center text-[11px] text-cream/50">
          © {new Date().getFullYear()} {settings.storeName} · Feito com carinho em {settings.city}/{settings.state}
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={generalWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group whatsapp-pulse fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-105 hover:bg-[#1ebe5d]"
        aria-label="Falar no WhatsApp"
      >
        <WhatsappIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-cream shadow-lg opacity-0 transition-opacity group-hover:opacity-100 sm:block">
          Fale com a adega
        </span>
      </a>

      {toast && (
        <div className="animate-pop-in fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-cream shadow-2xl">
          ✓ {toast}
        </div>
      )}

      <ProductModal
        product={activeProduct}
        settings={settings}
        onClose={() => setActiveProduct(null)}
      />
      <CartDrawer settings={settings} />
    </div>
  );
}

export function Storefront(props: {
  settings: PublicSettings;
  categories: StoreCategory[];
  products: StoreProduct[];
}) {
  return (
    <CartProvider>
      <StorefrontInner {...props} />
    </CartProvider>
  );
}
