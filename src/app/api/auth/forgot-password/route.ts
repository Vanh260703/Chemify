import { NextRequest, NextResponse } from "next/server";
import { forgotPasswordSchema } from "@/schemas/auth";
import { delay } from "@/lib/mock-db";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  // Luôn trả về sent:true để không lộ email nào tồn tại trong hệ thống
  return NextResponse.json({ sent: true });
}
