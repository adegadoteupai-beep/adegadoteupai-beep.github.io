import { db } from "@/db";
import { orders, products } from "@/db/schema";
import type { OrderItem } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { buildWhatsappUrl, formatBRL } from "@/lib/format";
import { getOrders, getSettings } from "@/lib/store";
import { inArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    return Response.json({ orders: await getOrders() });
  } catch (err) {
    console.error("orders get error", err);
    return Response.json({ error: "Erro ao carregar pedidos" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawItems = Array.isArray(body?.items) ? body.items : [];
    if (rawItems.length === 0) {
      return Response.json({ error: "Seu carrinho está vazio." }, { status: 400 });
    }
    const customerName = String(body?.customerName ?? "").trim().slice(0, 120);
    if (!customerName) {
      return Response.json({ error: "Informe seu nome para registrar o pedido." }, { status: 400 });
    }
    const customerPhone = String(body?.customerPhone ?? "").trim().slice(0, 40);
    const fulfillment = body?.fulfillment === "delivery" ? "delivery" : "retirada";
    const address = String(body?.address ?? "").trim().slice(0, 300);
    const notes = String(body?.notes ?? "").trim().slice(0, 600);

    const requestedIds = rawItems
      .map((it: { productId?: unknown }) => Number(it?.productId))
      .filter((id: number) => Number.isInteger(id) && id > 0);
    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.id, requestedIds));
    const byId = new Map(dbProducts.map((p) => [p.id, p]));

    const items: OrderItem[] = [];
    for (const raw of rawItems.slice(0, 60)) {
      const p = byId.get(Number(raw?.productId));
      if (!p || !p.active) continue;
      const qty = Math.min(99, Math.max(1, Math.floor(Number(raw?.quantity) || 1)));
      items.push({
        productId: p.id,
        title: p.title,
        quantity: qty,
        priceCents: p.priceCents,
      });
    }
    if (items.length === 0) {
      return Response.json(
        { error: "Nenhum produto válido encontrado no pedido." },
        { status: 400 },
      );
    }

    const subtotalCents = items.reduce(
      (sum, it) => sum + it.priceCents * it.quantity,
      0,
    );

    const [created] = await db
      .insert(orders)
      .values({
        customerName,
        customerPhone,
        fulfillment,
        address,
        notes,
        items,
        subtotalCents,
        status: "novo",
      })
      .returning();

    const settings = await getSettings();
    const lines = [
      `Olá, ${settings.storeName}! Faço o pedido #${created.id}:`,
      "",
      ...items.map(
        (it) => `• ${it.quantity}x ${it.title} — ${formatBRL(it.priceCents * it.quantity)}`,
      ),
      "",
      `Total dos itens: ${formatBRL(subtotalCents)}`,
      fulfillment === "delivery" ? "Entrega: Delivery" : "Entrega: Retirada na loja",
    ];
    if (address) lines.push(`Endereço: ${address}`);
    if (customerPhone) lines.push(`Telefone: ${customerPhone}`);
    if (notes) lines.push(`Obs: ${notes}`);
    lines.push("", "Aguardo a confirmação, por favor! 🍷🧀");

    const whatsappUrl = buildWhatsappUrl(
      settings.whatsapp,
      lines.join("\n"),
    );

    return Response.json(
      { ok: true, order: created, whatsappUrl },
      { status: 201 },
    );
  } catch (err) {
    console.error("orders post error", err);
    return Response.json({ error: "Erro ao registrar pedido." }, { status: 500 });
  }
}
