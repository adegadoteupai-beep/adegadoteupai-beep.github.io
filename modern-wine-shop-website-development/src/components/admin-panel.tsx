"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Box,
  Check,
  ClipboardList,
  Download,
  ExternalLink,
  Globe,
  LayoutDashboard,
  LogOut,
  PackagePlus,
  Pencil,
  Plus,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Tags,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ProductImage, WhatsappIcon } from "@/components/icons";
import { buildWhatsappUrl, formatBRL, formatDateBR } from "@/lib/format";
import type { OrderItem } from "@/db/schema";
import type { PublicSettings, StoreCategory, StoreProduct } from "@/components/types";

export type AdminOrder = {
  id: number;
  customerName: string;
  customerPhone: string;
  fulfillment: string;
  address: string;
  notes: string;
  items: OrderItem[];
  subtotalCents: number;
  status: string;
  createdAt: string;
};

type Tab = "overview" | "products" | "categories" | "orders" | "settings" | "publish" | "security";

type ProductFormState = {
  title: string;
  description: string;
  categoryId: string;
  price: string;
  compareAtPrice: string;
  wholesalePrice: string;
  imageUrl: string;
  extraImages: string;
  badge: string;
  featured: boolean;
  active: boolean;
};

const EMPTY_PRODUCT: ProductFormState = {
  title: "",
  description: "",
  categoryId: "",
  price: "",
  compareAtPrice: "",
  wholesalePrice: "",
  imageUrl: "",
  extraImages: "",
  badge: "",
  featured: false,
  active: true,
};

const STATUS_LABELS: Record<string, string> = {
  novo: "Novo",
  em_andamento: "Em andamento",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Erro ao processar solicitação");
  return data as T;
}

function ImageUploader({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (url: string) => void;
  label: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await api<{ url: string }>("/api/upload", {
        method: "POST",
        body: form,
      });
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro no upload");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-sand">
          <ProductImage src={value} alt="Prévia" className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-wine px-3 py-2 text-xs font-bold text-wine transition hover:bg-wine hover:text-cream disabled:opacity-60"
          >
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Enviando..." : "Enviar foto do computador"}
          </button>
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ou cole a URL da imagem"
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-xs outline-none focus:border-wine"
          />
          {error && <p className="text-[11px] text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function AdminPanel({
  settings,
  categories,
  products,
  orders,
}: {
  settings: PublicSettings;
  categories: StoreCategory[];
  products: StoreProduct[];
  orders: AdminOrder[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Products tab state
  const [productSearch, setProductSearch] = useState("");
  const [productCategory, setProductCategory] = useState("all");
  const [editingProduct, setEditingProduct] = useState<StoreProduct | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [form, setForm] = useState<ProductFormState>(EMPTY_PRODUCT);
  const [savingProduct, setSavingProduct] = useState(false);

  // Categories tab state
  const [newCatName, setNewCatName] = useState("");
  const [newCatOrder, setNewCatOrder] = useState("50");

  // Settings tab state
  const [settingsForm, setSettingsForm] = useState<PublicSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Security tab state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  function notify(message: string) {
    setFeedback(message);
    setError(null);
    window.setTimeout(() => setFeedback((cur) => (cur === message ? null : cur)), 3500);
  }

  function fail(err: unknown) {
    setError(err instanceof Error ? err.message : "Algo deu errado");
    setFeedback(null);
  }

  function openNewProduct() {
    setEditingProduct(null);
    setForm({ ...EMPTY_PRODUCT, categoryId: categories[0]?.id ? String(categories[0].id) : "" });
    setError(null);
    setShowProductForm(true);
  }

  function openEditProduct(p: StoreProduct) {
    setEditingProduct(p);
    setForm({
      title: p.title,
      description: p.description,
      categoryId: p.categoryId ? String(p.categoryId) : "",
      price: (p.priceCents / 100).toFixed(2).replace(".", ","),
      compareAtPrice: p.compareAtCents
        ? (p.compareAtCents / 100).toFixed(2).replace(".", ",")
        : "",
      wholesalePrice: p.wholesaleCents
        ? (p.wholesaleCents / 100).toFixed(2).replace(".", ",")
        : "",
      imageUrl: p.imageUrl,
      extraImages: p.gallery.slice(1).join("\n"),
      badge: p.badge,
      featured: p.featured,
      active: p.active,
    });
    setError(null);
    setShowProductForm(true);
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    setSavingProduct(true);
    setError(null);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        categoryId: form.categoryId || null,
        price: form.price,
        compareAtPrice: form.compareAtPrice || null,
        wholesalePrice: form.wholesalePrice || null,
        imageUrl: form.imageUrl,
        gallery: [
          form.imageUrl,
          ...form.extraImages
            .split(/[\n,]+/)
            .map((s) => s.trim())
            .filter(Boolean),
        ].filter(Boolean),
        badge: form.badge,
        featured: form.featured,
        active: form.active,
      };
      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : "/api/products";
      await api(url, {
        method: editingProduct ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setShowProductForm(false);
      notify(editingProduct ? "Produto atualizado com sucesso!" : "Produto adicionado à loja!");
      router.refresh();
    } catch (err) {
      fail(err);
    } finally {
      setSavingProduct(false);
    }
  }

  async function toggleProduct(p: StoreProduct, field: "active" | "featured") {
    try {
      await api(`/api/products/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: p.title,
          description: p.description,
          categoryId: p.categoryId,
          priceCents: p.priceCents,
          compareAtCents: p.compareAtCents,
          wholesaleCents: p.wholesaleCents,
          imageUrl: p.imageUrl,
          gallery: p.gallery,
          badge: p.badge,
          active: p.active,
          featured: p.featured,
          [field]: !p[field],
        }),
      });
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function deleteProduct(p: StoreProduct) {
    if (!window.confirm(`Excluir "${p.title}" da loja? Essa ação não pode ser desfeita.`)) return;
    try {
      await api(`/api/products/${p.id}`, { method: "DELETE" });
      notify("Produto excluído.");
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await api("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCatName, sortOrder: Number(newCatOrder) || 0 }),
      });
      setNewCatName("");
      notify("Categoria criada!");
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function updateCategory(cat: StoreCategory, patch: Partial<StoreCategory>) {
    try {
      await api(`/api/categories/${cat.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function deleteCategory(cat: StoreCategory) {
    if (!window.confirm(`Excluir a categoria "${cat.name}"? Os produtos serão mantidos sem categoria.`)) return;
    try {
      await api(`/api/categories/${cat.id}`, { method: "DELETE" });
      notify("Categoria excluída.");
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function updateOrderStatus(id: number, status: string) {
    try {
      await api(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      notify("Status do pedido atualizado.");
      router.refresh();
    } catch (err) {
      fail(err);
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    setError(null);
    try {
      await api("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      notify("Informações da loja salvas! As alterações já estão no site.");
      router.refresh();
    } catch (err) {
      fail(err);
    } finally {
      setSavingSettings(false);
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("A nova senha e a confirmação não coincidem.");
      return;
    }
    try {
      await api("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      notify("Senha alterada com sucesso!");
    } catch (err) {
      fail(err);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filteredProducts = useMemo(() => {
    const q = productSearch
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return products.filter((p) => {
      if (productCategory !== "all" && String(p.categoryId) !== productCategory) return false;
      if (!q) return true;
      return `${p.title} ${p.categoryName || ""}`
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(q);
    });
  }, [products, productSearch, productCategory]);

  const newOrders = orders.filter((o) => o.status === "novo").length;
  const trackedRevenue = orders
    .filter((o) => o.status !== "cancelado")
    .reduce((sum, o) => sum + o.subtotalCents, 0);

  const navItems: Array<{ id: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { id: "overview", label: "Visão geral", icon: LayoutDashboard },
    { id: "products", label: "Produtos", icon: Box, badge: products.length },
    { id: "categories", label: "Categorias", icon: Tags, badge: categories.length },
    { id: "orders", label: "Pedidos", icon: ClipboardList, badge: newOrders || undefined },
    { id: "settings", label: "Configurações", icon: Settings },
    { id: "publish", label: "Publicar grátis", icon: Globe },
    { id: "security", label: "Senha", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#f6f0e6]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-sepia/50">
              <ProductImage src={settings.logoUrl} alt="Logo" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-tight">{settings.storeName}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sepia">
                Painel administrativo
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-xs font-bold text-ink hover:border-wine hover:text-wine"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ver loja</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3 py-2 text-xs font-bold text-cream hover:bg-wine"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[225px_1fr]">
        {/* Sidebar / tabs */}
        <nav className="flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:sticky lg:top-20 lg:h-fit lg:flex-col lg:overflow-visible">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setTab(item.id); setError(null); }}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                  active
                    ? "bg-wine text-cream shadow-sm"
                    : "bg-white text-ink/80 hover:bg-sand"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.badge !== undefined && (
                  <span
                    className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? "bg-cream/20" : "bg-sand text-sepia"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Main content */}
        <main className="min-w-0">
          {feedback && (
            <div className="animate-pop-in mb-4 flex items-center gap-2 rounded-xl border border-[#25d366]/40 bg-[#eafaf0] px-4 py-3 text-sm font-semibold text-[#136c44]">
              <Check className="h-4 w-4" />
              {feedback}
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-semibold">Visão geral</h1>
                <p className="mt-1 text-sm text-muted">
                  Tudo o que acontece na sua adega, em um só lugar.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Produtos ativos", value: String(products.filter((p) => p.active).length), icon: Box },
                  { label: "Categorias", value: String(categories.length), icon: Tags },
                  { label: "Pedidos novos", value: String(newOrders), icon: ClipboardList },
                  { label: "Total registrado", value: formatBRL(trackedRevenue), icon: Star },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="rounded-2xl border border-line bg-white p-4">
                      <Icon className="h-5 w-5 text-wine" />
                      <p className="mt-3 font-display text-2xl font-bold">{stat.value}</p>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-5">
                  <h2 className="font-display text-xl font-semibold">Ações rápidas</h2>
                  <div className="mt-4 flex flex-col gap-2">
                    <button type="button" onClick={openNewProduct} className="flex items-center gap-2 rounded-xl bg-wine px-4 py-3 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark">
                      <PackagePlus className="h-4 w-4" />
                      Adicionar novo produto
                    </button>
                    <button type="button" onClick={() => setTab("settings")} className="flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-sand">
                      <Settings className="h-4 w-4 text-wine" />
                      Alterar WhatsApp e dados da loja
                    </button>
                    <button type="button" onClick={() => setTab("orders")} className="flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-sand">
                      <ClipboardList className="h-4 w-4 text-wine" />
                      Acompanhar pedidos
                    </button>
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-wine-dark p-5 text-cream">
                  <h2 className="font-display text-xl font-semibold">Dica para vender mais</h2>
                  <p className="mt-2 text-xs leading-relaxed text-cream/75">
                    Produtos com foto e <strong>Seleção do Pai</strong> aparecem em
                    destaque na página inicial. Cadastre sempre uma boa foto,
                    descrição e preço do atacado para atrair tanto clientes de
                    varejo quanto revendedores.
                  </p>
                  <Link href="/" target="_blank" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#e9c79a] hover:underline">
                    Abrir loja para clientes
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">Últimos pedidos</h2>
                  <button type="button" onClick={() => setTab("orders")} className="text-xs font-bold text-wine hover:underline">
                    Ver todos
                  </button>
                </div>
                {orders.length === 0 ? (
                  <p className="mt-4 text-sm text-muted">Ainda não há pedidos registrados pelo site.</p>
                ) : (
                  <div className="mt-4 divide-y divide-line">
                    {orders.slice(0, 5).map((o) => (
                      <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                        <div>
                          <p className="font-semibold">#{o.id} · {o.customerName}</p>
                          <p className="text-xs text-muted">
                            {o.items.reduce((s, i) => s + i.quantity, 0)} itens · {formatDateBR(o.createdAt)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-wine">{formatBRL(o.subtotalCents)}</span>
                          <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] font-bold uppercase text-[#7a4a24]">
                            {STATUS_LABELS[o.status] || o.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {tab === "products" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-3xl font-semibold">Produtos</h1>
                  <p className="mt-1 text-sm text-muted">
                    {products.length} itens cadastrados · adicione, edite ou remova quando quiser
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewProduct}
                  className="inline-flex items-center gap-2 rounded-xl bg-wine px-4 py-3 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark"
                >
                  <Plus className="h-4 w-4" />
                  Adicionar produto
                </button>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Buscar produto..."
                    className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-wine"
                  />
                </div>
                <select
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                  className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                >
                  <option value="all">Todas as categorias</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="divide-y divide-line">
                  {filteredProducts.slice(0, 80).map((p) => (
                    <div key={p.id} className="flex flex-wrap items-center gap-3 p-3 sm:flex-nowrap">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <ProductImage src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{p.title}</p>
                        <p className="truncate text-[11px] text-muted">
                          {p.categoryName || "Sem categoria"}
                          {p.wholesaleCents ? ` · Atacado ${formatBRL(p.wholesaleCents)}` : ""}
                          {p.badge ? ` · ${p.badge}` : ""}
                        </p>
                      </div>
                      <span className="w-20 text-right font-display text-base font-bold text-wine">
                        {formatBRL(p.priceCents)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleProduct(p, "featured")}
                          title="Destaque na página inicial"
                          className={`rounded-lg px-2 py-1.5 text-[10px] font-bold uppercase transition ${
                            p.featured ? "bg-wine text-cream" : "bg-sand text-muted hover:text-wine"
                          }`}
                        >
                          Destaque
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleProduct(p, "active")}
                          title="Mostrar ou ocultar na loja"
                          className={`rounded-lg px-2 py-1.5 text-[10px] font-bold uppercase transition ${
                            p.active ? "bg-[#e7f8ed] text-[#136c44]" : "bg-red-50 text-red-700"
                          }`}
                        >
                          {p.active ? "Ativo" : "Oculto"}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-wine hover:bg-sand"
                          aria-label={`Editar ${p.title}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted hover:bg-red-50 hover:text-red-700"
                          aria-label={`Excluir ${p.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {filteredProducts.length > 80 && (
                  <p className="border-t border-line p-3 text-center text-xs text-muted">
                    Exibindo os primeiros 80 de {filteredProducts.length}. Use a busca para encontrar outros.
                  </p>
                )}
                {filteredProducts.length === 0 && (
                  <p className="p-8 text-center text-sm text-muted">Nenhum produto encontrado.</p>
                )}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {tab === "categories" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-3xl font-semibold">Categorias</h1>
                <p className="mt-1 text-sm text-muted">
                  Organize a vitrine e os filtros do catálogo.
                </p>
              </div>
              <form onSubmit={addCategory} className="flex flex-wrap items-end gap-3 rounded-2xl border border-line bg-white p-4">
                <div className="min-w-[200px] flex-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Nova categoria</label>
                  <input
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="Ex: Vinho rosé, Queijos..."
                    required
                    className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
                <div className="w-28">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Ordem</label>
                  <input
                    type="number"
                    value={newCatOrder}
                    onChange={(e) => setNewCatOrder(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-wine px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark">
                  <Plus className="h-4 w-4" /> Criar
                </button>
              </form>
              <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                {categories.map((cat) => (
                  <div key={cat.id} className="flex flex-wrap items-center gap-3 p-3">
                    <input
                      defaultValue={cat.name}
                      onBlur={(e) => {
                        if (e.target.value.trim() && e.target.value.trim() !== cat.name) {
                          updateCategory(cat, { name: e.target.value.trim() });
                        }
                      }}
                      className="min-w-[160px] flex-1 rounded-lg border border-transparent px-2 py-1.5 text-sm font-semibold hover:border-line focus:border-wine focus:outline-none"
                    />
                    <input
                      type="number"
                      defaultValue={cat.sortOrder}
                      onBlur={(e) => {
                        if (Number(e.target.value) !== cat.sortOrder) {
                          updateCategory(cat, { sortOrder: Number(e.target.value) });
                        }
                      }}
                      className="w-20 rounded-lg border border-line px-2 py-1.5 text-center text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => updateCategory(cat, { active: !cat.active })}
                      className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold uppercase ${
                        cat.active ? "bg-[#e7f8ed] text-[#136c44]" : "bg-sand text-muted"
                      }`}
                    >
                      {cat.active ? "Visível" : "Oculta"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(cat)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-red-50 hover:text-red-700"
                      aria-label={`Excluir ${cat.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === "orders" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-3xl font-semibold">Pedidos registrados</h1>
                <p className="mt-1 text-sm text-muted">
                  Pedidos enviados pelo site ficam salvos aqui, mesmo que o cliente não conclua no WhatsApp.
                </p>
              </div>
              {orders.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center text-sm text-muted">
                  Nenhum pedido registrado ainda.
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => {
                    const phoneMsg = `Olá, ${o.customerName}! Recebemos seu pedido #${o.id} na Adega do Teu Pai no valor de ${formatBRL(o.subtotalCents)}. Vamos confirmar com você!`;
                    return (
                      <div key={o.id} className="rounded-2xl border border-line bg-white p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-display text-xl font-bold text-wine">#{o.id}</span>
                              <span className="text-xs text-muted">{formatDateBR(o.createdAt)}</span>
                            </div>
                            <p className="mt-1 text-sm font-semibold">{o.customerName}</p>
                            <p className="text-xs text-muted">
                              {o.customerPhone || "Sem telefone"} · {o.fulfillment === "delivery" ? "Delivery" : "Retirada"}
                              {o.address ? ` · ${o.address}` : ""}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xl font-bold text-wine">
                              {formatBRL(o.subtotalCents)}
                            </span>
                            <select
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                              className="rounded-lg border border-line bg-cream px-2 py-1.5 text-xs font-bold outline-none focus:border-wine"
                            >
                              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                              ))}
                            </select>
                            {o.customerPhone && (
                              <a
                                href={buildWhatsappUrl(o.customerPhone, phoneMsg)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25d366] text-white hover:bg-[#1ebe5d]"
                                title="Falar com o cliente no WhatsApp"
                              >
                                <WhatsappIcon className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="mt-3 rounded-xl bg-cream px-3 py-2 text-xs text-ink/80">
                          {o.items.map((it) => (
                            <div key={it.productId} className="flex justify-between py-0.5">
                              <span>{it.quantity}x {it.title}</span>
                              <span className="font-semibold">{formatBRL(it.priceCents * it.quantity)}</span>
                            </div>
                          ))}
                        </div>
                        {o.notes && (
                          <p className="mt-2 text-xs text-muted">Obs: {o.notes}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS */}
          {tab === "settings" && (
            <form onSubmit={saveSettings} className="space-y-5">
              <div>
                <h1 className="font-display text-3xl font-semibold">Configurações da loja</h1>
                <p className="mt-1 text-sm text-muted">
                  Tudo o que você alterar aqui aparece imediatamente no site para os clientes.
                </p>
              </div>

              <div className="space-y-5 rounded-2xl border border-line bg-white p-5">
                <h2 className="font-display text-xl font-semibold">Contato & WhatsApp</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Nome da loja</label>
                    <input value={settingsForm.storeName} onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">WhatsApp (com DDD) *</label>
                    <input value={settingsForm.whatsapp} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })} placeholder="(21) 99999-9999" className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                    <p className="mt-1 text-[11px] text-muted">Todos os botões de WhatsApp do site usam este número.</p>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Mensagem inicial do WhatsApp</label>
                  <textarea rows={2} value={settingsForm.whatsappMessage} onChange={(e) => setSettingsForm({ ...settingsForm, whatsappMessage: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-wine" />
                </div>
              </div>

              <div className="space-y-5 rounded-2xl border border-line bg-white p-5">
                <h2 className="font-display text-xl font-semibold">Endereço, horário e entrega</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Rua e número</label>
                    <input value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Bairro</label>
                    <input value={settingsForm.neighborhood} onChange={(e) => setSettingsForm({ ...settingsForm, neighborhood: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Cidade</label>
                    <input value={settingsForm.city} onChange={(e) => setSettingsForm({ ...settingsForm, city: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">UF</label>
                      <input value={settingsForm.state} onChange={(e) => setSettingsForm({ ...settingsForm, state: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">CEP</label>
                      <input value={settingsForm.cep} onChange={(e) => setSettingsForm({ ...settingsForm, cep: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Ponto de referência</label>
                    <input value={settingsForm.reference} onChange={(e) => setSettingsForm({ ...settingsForm, reference: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Horários</label>
                    <input value={settingsForm.hours} onChange={(e) => setSettingsForm({ ...settingsForm, hours: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Chave Pix</label>
                    <input value={settingsForm.pixKey} onChange={(e) => setSettingsForm({ ...settingsForm, pixKey: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Informações de entrega</label>
                    <input value={settingsForm.deliveryInfo} onChange={(e) => setSettingsForm({ ...settingsForm, deliveryInfo: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
                  </div>
                </div>
              </div>

              <div className="space-y-5 rounded-2xl border border-line bg-white p-5">
                <h2 className="font-display text-xl font-semibold">Textos & Identidade visual</h2>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Frase de destaque (hero)</label>
                  <textarea rows={2} value={settingsForm.tagline} onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-wine" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Sobre a adega</label>
                  <textarea rows={3} value={settingsForm.intro} onChange={(e) => setSettingsForm({ ...settingsForm, intro: e.target.value })} className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-wine" />
                </div>
                <ImageUploader label="Logotipo" value={settingsForm.logoUrl} onChange={(url) => setSettingsForm({ ...settingsForm, logoUrl: url })} />
                <ImageUploader label="Banner principal" value={settingsForm.bannerUrl} onChange={(url) => setSettingsForm({ ...settingsForm, bannerUrl: url })} />
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-wine px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {savingSettings ? "Salvando..." : "Salvar alterações"}
              </button>
            </form>
          )}

          {/* PUBLISH */}
          {tab === "publish" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-3xl font-semibold">Como colocar no ar de graça</h1>
                <p className="mt-1 text-sm text-muted">
                  Este site usa banco de dados e servidor (para salvar produtos, pedidos e fotos),
                  então não funciona em hospedagem só de arquivos estáticos. Escolha uma das
                  opções abaixo — a <strong>Opção 1</strong> é a mais fácil e rápida.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-wine/30 bg-wine-dark p-5 text-cream">
                <div>
                  <h2 className="font-display text-xl font-semibold">Backup do seu catálogo</h2>
                  <p className="mt-1 text-xs text-cream/75">
                    Baixe configurações, categorias, produtos e pedidos em JSON antes de migrar.
                    (Fotos enviadas pelo computador ficam salvas no banco, não neste arquivo.)
                  </p>
                </div>
                <a
                  href="/api/backup"
                  download="backup-adega-do-teu-pai.json"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#e9c79a] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink hover:bg-white"
                >
                  <Download className="h-4 w-4" />
                  Baixar backup
                </a>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5">
                <span className="rounded-full bg-[#e7f8ed] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#136c44]">
                  Opção 1 · Recomendada · Grátis
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold">
                  Vercel (site) + Neon (banco PostgreSQL)
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Você ganha um endereço <strong>seusite.vercel.app</strong> em minutos, com
                  HTTPS e renovação automática do certificado. Funciona perfeitamente para divulgar no WhatsApp e nas redes sociais.
                </p>
                <ol className="mt-4 space-y-3 text-sm">
                  <li>
                    <strong>1. Crie o banco grátis:</strong> entre em{" "}
                    <a href="https://neon.tech" target="_blank" rel="noopener noreferrer" className="font-semibold text-wine underline">neon.tech</a>,
                    crie uma conta e um projeto. Copie a <em>Connection String</em> (use a opção
                    com pooler/PgBouncer). Ela começa com <code className="rounded bg-sand px-1">postgresql://</code>.
                  </li>
                  <li>
                    <strong>2. Suba o código para o GitHub:</strong> crie um repositório privado
                    em <a href="https://github.com/new" target="_blank" rel="noopener noreferrer" className="font-semibold text-wine underline">github.com/new</a> e rode no seu computador, na pasta do projeto:
                    <pre className="mt-2 overflow-x-auto rounded-xl bg-ink p-3 text-[11px] leading-relaxed text-cream">{`git init
git add .
git commit -m "Adega do Teu Pai"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main`}</pre>
                  </li>
                  <li>
                    <strong>3. Importe na Vercel:</strong> entre em{" "}
                    <a href="https://vercel.com/new" target="_blank" rel="noopener noreferrer" className="font-semibold text-wine underline">vercel.com/new</a>,
                    faça login com o GitHub e importe o repositório. Em{" "}
                    <em>Environment Variables</em> adicione:
                    <pre className="mt-2 overflow-x-auto rounded-xl bg-ink p-3 text-[11px] leading-relaxed text-cream">{`DATABASE_URL = a string copiada do Neon
ADMIN_PASSWORD = uma senha forte só sua
ADMIN_SESSION_SECRET = qualquer texto longo e aleatório`}</pre>
                    Clique em <strong>Deploy</strong>.
                  </li>
                  <li>
                    <strong>4. Crie as tabelas no banco novo:</strong> no seu computador, rode:
                    <pre className="mt-2 overflow-x-auto rounded-xl bg-ink p-3 text-[11px] leading-relaxed text-cream">{`DATABASE_URL="cole-a-string-do-neon-aqui" npx drizzle-kit push --force`}</pre>
                    Na primeira visita ao site, os <strong>205 produtos e 24 categorias</strong> são
                    carregados automaticamente. Depois entre em <code className="rounded bg-sand px-1">/admin/login</code>{" "}
                    com a senha que você definiu em <code className="rounded bg-sand px-1">ADMIN_PASSWORD</code>.
                  </li>
                </ol>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-5">
                  <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#7a4a24]">
                    Opção 2 · Mais robusta
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    Oracle Cloud Always Free (servidor próprio)
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Uma máquina virtual ARM gratuita <strong>para sempre</strong> (não dorme, sem
                    limite de tempo). Você instala Docker, PostgreSQL e o site, e usa um domínio
                    gratuito tipo DuckDNS ou um .com.br próprio. Ideal para quem quer rodar tudo
                    sem depender de limites de planos free — mas exige mais conhecimento técnico.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-5">
                  <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#7a4a24]">
                    Opção 3 · Simples, mas com espera
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    Render Web Service + Postgres
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Também conecta ao GitHub direto. Atenção: o plano gratuito desliga o site
                    após 15 minutos sem acesso (a primeira visita demora ~30s para acordar) e o
                    banco gratuito dura 30 dias. Bom para testar, menos ideal para vender.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-sepia/40 bg-sand/70 p-5 text-xs leading-relaxed text-[#6d4426]">
                <p className="font-bold uppercase tracking-wider">Antes de publicar, lembre-se:</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>Confira em <strong>Configurações</strong> se o WhatsApp, endereço e horários estão certos.</li>
                  <li>Os links do WhatsApp usam o número cadastrado lá — mude uma vez e todos os botões atualizam.</li>
                  <li>Fotos enviadas ficam no banco de dados (máx. 5 MB cada). Comprima imagens grandes para não estourar o limite grátis do Neon.</li>
                  <li>O endereço <strong>.vercel.app</strong> é gratuito e funciona perfeitamente para divulgar no WhatsApp e Instagram. Se quiser um domínio próprio depois, conecte um .com.br na Vercel.</li>
                  <li>Nunca compartilhe sua senha do painel nem a <code className="rounded bg-white px-1">DATABASE_URL</code>.</li>
                </ul>
              </div>
            </div>
          )}

          {/* SECURITY */}
          {tab === "security" && (
            <form onSubmit={changePassword} className="max-w-lg space-y-5 rounded-2xl border border-line bg-white p-6">
              <div>
                <h1 className="font-display text-3xl font-semibold">Alterar senha</h1>
                <p className="mt-1 text-sm text-muted">
                  Use uma senha só sua para proteger o painel da adega.
                </p>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Senha atual</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Nova senha</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={4} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Confirmar nova senha</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={4} className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-wine" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-wine px-5 py-3 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark">
                <ShieldCheck className="h-4 w-4" /> Atualizar senha
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Product modal */}
      {showProductForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setShowProductForm(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="animate-pop-in max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line bg-white px-6 py-4">
              <h2 className="font-display text-2xl font-semibold">
                {editingProduct ? "Editar produto" : "Adicionar produto"}
              </h2>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-sand"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveProduct} className="space-y-4 p-6">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Nome do produto *</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Ex: Pinta Negra Reserva 750ml"
                  required
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Preço de venda (R$) *</label>
                  <input
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="58,00"
                    required
                    className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Preço anterior (opcional)</label>
                  <input
                    value={form.compareAtPrice}
                    onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })}
                    placeholder="69,90"
                    className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Preço atacado (opcional)</label>
                  <input
                    value={form.wholesalePrice}
                    onChange={(e) => setForm({ ...form, wholesalePrice: e.target.value })}
                    placeholder="51,00"
                    className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Categoria</label>
                  <select
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                  >
                    <option value="">Sem categoria</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Selo (opcional)</label>
                  <input
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Ex: Seleção do Pai, Mais pedido"
                    className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-wine"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">Descrição</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tipo, origem, uvas, peso, harmonização..."
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-wine"
                />
              </div>

              <ImageUploader
                label="Foto principal do produto"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
              />

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                  Fotos adicionais da galeria (uma URL por linha, opcional)
                </label>
                <textarea
                  rows={2}
                  value={form.extraImages}
                  onChange={(e) => setForm({ ...form, extraImages: e.target.value })}
                  placeholder="https://..."
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-xs outline-none focus:border-wine"
                />
              </div>

              <div className="flex flex-wrap gap-5 rounded-xl border border-line bg-white p-3">
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#6e2a32]"
                  />
                  Destacar na página inicial
                </label>
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    className="h-4 w-4 accent-[#6e2a32]"
                  />
                  Visível na loja
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-sand"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-wine px-5 py-3 text-xs font-bold uppercase tracking-wider text-cream hover:bg-wine-dark disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {savingProduct ? "Salvando..." : editingProduct ? "Salvar alterações" : "Publicar produto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
