import { db } from "@/db";
import { media } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import crypto from "node:crypto";

export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return Response.json({ error: "Nenhuma imagem enviada." }, { status: 400 });
    }
    if (!ALLOWED.has(file.type)) {
      return Response.json(
        { error: "Use uma imagem JPG, PNG, WEBP ou GIF." },
        { status: 400 },
      );
    }
    if (file.size > MAX_BYTES) {
      return Response.json(
        { error: "A imagem deve ter no máximo 5 MB." },
        { status: 400 },
      );
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const id = crypto.randomUUID();
    await db.insert(media).values({
      id,
      mimeType: file.type,
      dataBase64: buffer.toString("base64"),
    });
    return Response.json({ ok: true, url: `/api/media/${id}` }, { status: 201 });
  } catch (err) {
    console.error("upload error", err);
    return Response.json({ error: "Erro ao enviar imagem." }, { status: 500 });
  }
}
