import { db } from "@/db";
import { storeSettings } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSettings } from "@/lib/store";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

const EDITABLE_FIELDS = [
  "storeName",
  "tagline",
  "intro",
  "whatsapp",
  "whatsappMessage",
  "address",
  "neighborhood",
  "city",
  "state",
  "cep",
  "reference",
  "hours",
  "pixKey",
  "logoUrl",
  "bannerUrl",
  "deliveryInfo",
] as const;

type EditableField = (typeof EDITABLE_FIELDS)[number];

export async function GET() {
  try {
    const settings = await getSettings();
    const { adminPasswordHash: _ignored, ...publicSettings } = settings;
    void _ignored;
    return Response.json({ settings: publicSettings });
  } catch (err) {
    console.error("settings get error", err);
    return Response.json({ error: "Erro ao carregar configurações" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const update: Partial<Record<EditableField, string>> & { updatedAt: Date } = {
      updatedAt: new Date(),
    };
    for (const field of EDITABLE_FIELDS) {
      if (typeof body?.[field] === "string") {
        update[field] = body[field].trim();
      }
    }
    const settings = await getSettings();
    await db
      .update(storeSettings)
      .set(update)
      .where(eq(storeSettings.id, settings.id));
    const [fresh] = await db
      .select()
      .from(storeSettings)
      .where(eq(storeSettings.id, settings.id));
    const { adminPasswordHash: _ignored, ...publicSettings } = fresh;
    void _ignored;
    return Response.json({ ok: true, settings: publicSettings });
  } catch (err) {
    console.error("settings patch error", err);
    return Response.json({ error: "Erro ao salvar configurações" }, { status: 500 });
  }
}
