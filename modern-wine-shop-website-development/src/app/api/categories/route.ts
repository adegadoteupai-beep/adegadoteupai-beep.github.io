import { db } from "@/db";
import { categories } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { slugify } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    if (!name) return Response.json({ error: "Informe o nome da categoria." }, { status: 400 });
    const slug = `${slugify(name)}-${Math.random().toString(36).slice(2, 6)}`;
    const [created] = await db
      .insert(categories)
      .values({
        name,
        slug,
        sortOrder: Number(body?.sortOrder) || 0,
        active: body?.active !== false,
      })
      .returning();
    return Response.json({ ok: true, category: created }, { status: 201 });
  } catch (err) {
    console.error("categories post error", err);
    return Response.json({ error: "Erro ao criar categoria" }, { status: 500 });
  }
}
