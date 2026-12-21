import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { parseProductInput } from "@/lib/product-input";
import { getActiveProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const list = await getActiveProducts();
    return Response.json({ products: list });
  } catch (err) {
    console.error("products get error", err);
    return Response.json({ error: "Erro ao carregar produtos" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { data, error } = parseProductInput(body);
    if (!data) {
      return Response.json({ error }, { status: 400 });
    }
    const [created] = await db.insert(products).values(data).returning();
    return Response.json({ ok: true, product: created }, { status: 201 });
  } catch (err) {
    console.error("products post error", err);
    return Response.json({ error: "Erro ao criar produto" }, { status: 500 });
  }
}
