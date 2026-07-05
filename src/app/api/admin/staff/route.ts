import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { createStaffSchema } from "@/schemas/admin";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = createStaffSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  const { email } = parsed.data;
  if (db.users.findByEmail(email)) {
    return NextResponse.json({ message: "Email này đã được sử dụng" }, { status: 409 });
  }

  const { phone, ...rest } = parsed.data;
  const user = db.users.createStaff({ ...rest, phone: phone || undefined });

  await delay(700);
  return NextResponse.json({ user }, { status: 201 });
}
