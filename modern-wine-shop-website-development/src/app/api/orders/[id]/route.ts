import { db } from "@/db";
import { orders } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

const ALLOWED_STATUS = new Set(["novo", "em_andamento", "concluido", "cancelado"]);

export async function PATCH(request: Request, { params }: Context) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const orderId = Number(id);
    const body = await request.json();
    const status = String(body?.status ?? "");
    if (!Number.isInteger(orderId) || !ALLOWED_STATUS.has(status)) {
      return Response.json({ error: "Dados inválidos" }, { status: 400 });
    }
    const [updated] = await db
      .update(orders)
      .set({ status })
      .where(eq(orders.id, orderId))
      .returning();
    if (!updated) return Response.json({ error: "Pedido não encontrado" }, { status: 404 });
    return Response.json({ ok: true, order: updated });
  } catch (err) {
    console.error("orders patch error", err);
    return Response.json({ error: "Erro ao atualizar pedido" }, { status: 500 });
  }
}
