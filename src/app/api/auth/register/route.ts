import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/schemas/auth";
import { db, delay, toPublicUser } from "@/lib/mock-db";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const { fullName, email, phone, password } = parsed.data;
  if (db.users.findByEmail(email)) {
    return NextResponse.json({ message: "Email này đã được sử dụng" }, { status: 409 });
  }

  const user = db.users.create({ fullName, email, phone: phone || undefined, password });

  return NextResponse.json(
    { accessToken: `mock-token-${user.id}`, user: toPublicUser(user) },
    { status: 201 },
  );
}
