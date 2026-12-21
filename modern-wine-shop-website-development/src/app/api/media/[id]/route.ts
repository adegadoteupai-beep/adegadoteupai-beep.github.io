import { db } from "@/db";
import { media } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
    if (!row) return new Response("Not found", { status: 404 });
    const buffer = Buffer.from(row.dataBase64, "base64");
    return new Response(buffer, {
      headers: {
        "Content-Type": row.mimeType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Length": String(buffer.length),
      },
    });
  } catch (err) {
    console.error("media get error", err);
    return new Response("Error", { status: 500 });
  }
}
