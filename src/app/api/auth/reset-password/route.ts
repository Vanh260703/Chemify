import { NextRequest, NextResponse } from "next/server";
import { resetPasswordSchema } from "@/schemas/auth";
import { delay } from "@/lib/mock-db";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const parsed = resetPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  // BE thật sẽ kiểm tra token đặt lại; mock luôn thành công
  return NextResponse.json({ ok: true });
}
