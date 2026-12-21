import { db } from "@/db";
import { categories } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const categoryId = Number(id);
    if (!Number.isInteger(categoryId)) {
      return Response.json({ error: "ID inválido" }, { status: 400 });
    }
    const body = await request.json();
    const update: Partial<typeof categories.$inferInsert> = {};
    if (typeof body?.name === "string" && body.name.trim()) update.name = body.name.trim();
    if (body?.sortOrder !== undefined) update.sortOrder = Number(body.sortOrder) || 0;
    if (body?.active !== undefined) update.active = body.active === true || body.active === "true";
    const [updated] = await db
      .update(categories)
      .set(update)
      .where(eq(categories.id, categoryId))
      .returning();
    if (!updated) return Response.json({ error: "Categoria não encontrada" }, { status: 404 });
    return Response.json({ ok: true, category: updated });
  } catch (err) {
    console.error("categories patch error", err);
    return Response.json({ error: "Erro ao atualizar categoria" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const categoryId = Number(id);
    if (!Number.isInteger(categoryId)) {
      return Response.json({ error: "ID inválido" }, { status: 400 });
    }
    await db.delete(categories).where(eq(categories.id, categoryId));
    return Response.json({ ok: true });
  } catch (err) {
    console.error("categories delete error", err);
    return Response.json({ error: "Erro ao excluir categoria" }, { status: 500 });
  }
}
