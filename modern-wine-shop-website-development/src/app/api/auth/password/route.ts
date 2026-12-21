import { db } from "@/db";
import { storeSettings } from "@/db/schema";
import { hashPassword, isAdminAuthenticated, verifyPassword } from "@/lib/auth";
import { getSettings } from "@/lib/store";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const current = String(body?.currentPassword ?? "");
    const next = String(body?.newPassword ?? "");
    if (next.length < 4) {
      return Response.json(
        { error: "A nova senha deve ter pelo menos 4 caracteres." },
        { status: 400 },
      );
    }
    const settings = await getSettings();
    if (!verifyPassword(current, settings.adminPasswordHash)) {
      return Response.json(
        { error: "Senha atual incorreta." },
        { status: 400 },
      );
    }
    await db
      .update(storeSettings)
      .set({ adminPasswordHash: hashPassword(next), updatedAt: new Date() })
      .where(eq(storeSettings.id, settings.id));
    return Response.json({ ok: true });
  } catch (err) {
    console.error("password change error", err);
    return Response.json({ error: "Erro ao alterar senha." }, { status: 500 });
  }
}
