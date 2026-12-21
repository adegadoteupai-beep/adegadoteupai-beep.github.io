import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { parseProductInput } from "@/lib/product-input";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return Response.json({ error: "ID inválido" }, { status: 400 });
    }
    const body = await request.json();
    const { data, error } = parseProductInput(body);
    if (!data) return Response.json({ error }, { status: 400 });
    const { slug: _slug, ...update } = data;
    void _slug;
    const [updated] = await db
      .update(products)
      .set({ ...update, updatedAt: new Date() })
      .where(eq(products.id, productId))
      .returning();
    if (!updated) {
      return Response.json({ error: "Produto não encontrado" }, { status: 404 });
    }
    return Response.json({ ok: true, product: updated });
  } catch (err) {
    console.error("products patch error", err);
    return Response.json({ error: "Erro ao atualizar produto" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return Response.json({ error: "ID inválido" }, { status: 400 });
    }
    await db.delete(products).where(eq(products.id, productId));
    return Response.json({ ok: true });
  } catch (err) {
    console.error("products delete error", err);
    return Response.json({ error: "Erro ao excluir produto" }, { status: 500 });
  }
}
