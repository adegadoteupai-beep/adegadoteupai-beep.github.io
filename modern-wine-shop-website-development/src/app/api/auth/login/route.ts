import { getSettings } from "@/lib/store";
import { setAdminCookie, verifyPassword } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = String(body?.password ?? "");
    const settings = await getSettings();
    if (!verifyPassword(password, settings.adminPasswordHash)) {
      return Response.json(
        { ok: false, error: "Senha incorreta. Tente novamente." },
        { status: 401 },
      );
    }
    await setAdminCookie();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("login error", err);
    return Response.json(
      { ok: false, error: "Não foi possível entrar agora." },
      { status: 500 },
    );
  }
}
