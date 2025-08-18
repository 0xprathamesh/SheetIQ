import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { enforceAndRecordUsage } from "@/lib/quota";

const bodySchema = z.object({ pages: z.number().int().positive().max(10000) });

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || !session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const json = await request.json();
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const userId = session.user.id as string;
  const result = await enforceAndRecordUsage(userId, parsed.data.pages);
  if (!result.allowed) {
    return NextResponse.json(
      { error: result.reason, remaining: result.remaining ?? 0 },
      { status: 403 }
    );
  }
  return NextResponse.json({ ok: true, remaining: result.remaining ?? null });
}
