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

  // identifier: email (học sinh/admin) hoặc username (trợ giảng)
  const { identifier, password } = parsed.data;
  const user = db.users.findByIdentifier(identifier);
  if (!user || user.password !== password) {
    return NextResponse.json(
      { message: "Tài khoản hoặc mật khẩu không đúng" },
      { status: 401 },
    );
  }

  return NextResponse.json({
    accessToken: `mock-token-${user.id}`,
    user: toPublicUser(user),
  });
}
