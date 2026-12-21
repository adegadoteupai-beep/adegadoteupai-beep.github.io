import { db } from "@/db";
import { categories, orders, products, storeSettings } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { ensureSeeded } from "@/db/seed";
import { asc, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    await ensureSeeded();
    const [settingsRows, categoryRows, productRows, orderRows] = await Promise.all([
      db.select().from(storeSettings).limit(1),
      db.select().from(categories).orderBy(asc(categories.sortOrder)),
      db.select().from(products).orderBy(asc(products.title)),
      db.select().from(orders).orderBy(desc(orders.createdAt)),
    ]);

    const { adminPasswordHash: _ignored, ...publicSettings } = settingsRows[0] ?? {};
    void _ignored;

    const payload = {
      exportedAt: new Date().toISOString(),
      site: "Adega do Teu Pai",
      settings: publicSettings,
      categories: categoryRows,
      products: productRows,
      orders: orderRows,
    };

    return new Response(JSON.stringify(payload, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="backup-adega-do-teu-pai.json"',
      },
    });
  } catch (err) {
    console.error("backup error", err);
    return Response.json({ error: "Erro ao gerar backup" }, { status: 500 });
  }
}
