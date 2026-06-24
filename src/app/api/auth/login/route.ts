import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/schemas/auth";
import { db, delay, toPublicUser } from "@/lib/mock-db";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const { email, password } = parsed.data;
  const user = db.users.findByEmail(email);
  if (!user || user.password !== password) {
    return NextResponse.json({ message: "Email hoặc mật khẩu không đúng" }, { status: 401 });
  }

  return NextResponse.json({
    accessToken: `mock-token-${user.id}`,
    user: toPublicUser(user),
  });
}
