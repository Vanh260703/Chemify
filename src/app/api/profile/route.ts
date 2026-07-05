import { NextRequest, NextResponse } from "next/server";
import { updateProfileSchema } from "@/schemas/profile";
import { db, delay, toPublicUser } from "@/lib/mock-db";

export async function PATCH(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { userId?: string };
  const { userId } = body;

  // Re-validate bằng đúng schema như FE
  const parsed = updateProfileSchema.safeParse(body);
  if (!userId || !parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const { fullName, phone, facebook } = parsed.data;
  const updated = db.users.update(userId, {
    fullName,
    phone: phone || undefined,
    facebook: facebook || undefined,
  });
  if (!updated) {
    return NextResponse.json({ message: "Không tìm thấy người dùng" }, { status: 404 });
  }

  return NextResponse.json({ user: toPublicUser(updated) });
}
