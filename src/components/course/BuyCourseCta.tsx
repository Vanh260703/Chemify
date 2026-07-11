"use client";

import Link from "next/link";
import { Check, ShoppingCart, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import { useLoginGate } from "@/stores/loginGateStore";
import { isStaff } from "@/lib/access";
import { formatPrice } from "@/lib/format";

export default function BuyCourseCta({
  courseId,
  price,
  variant = "light",
  className = "",
}: {
  courseId: string;
  price: number;
  /** "light" = nền trắng (dùng trên nền xanh đậm), "dark" = nền xanh (dùng trên nền trắng) */
  variant?: "light" | "dark";
  className?: string;
}) {
  const user = useAuthStore((s) => s.user);
  const showLoginGate = useLoginGate((s) => s.show);
  const isEnrolled = !!user?.enrollments?.some((e) => e.courseId === courseId);

  const btnLight =
    "inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark transition hover:bg-mint";
  const btnDark =
    "inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark";
  const btnCls = variant === "dark" ? btnDark : btnLight;
  const badgeCls = `inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${
    variant === "dark" ? "bg-brand/10 text-brand" : "bg-white/20 text-white"
  } ${className}`;

  // Admin/teacher: xem để quản lý — không mua, không hiện giá
  if (isStaff(user)) {
    return (
      <span className={badgeCls}>
        <ShieldCheck size={16} /> Chế độ quản trị — xem toàn bộ
      </span>
    );
  }

  if (isEnrolled) {
    return (
      <span className={badgeCls}>
        <Check size={16} /> Đã sở hữu khoá học
      </span>
    );
  }

  if (!user) {
    return (
      <button onClick={showLoginGate} className={`${btnCls} ${className}`}>
        <ShoppingCart size={16} /> Mua ngay — {formatPrice(price)}
      </button>
    );
  }

  return (
    <Link href={`/thanh-toan/${courseId}`} className={`${btnCls} ${className}`}>
      <ShoppingCart size={16} /> Mua ngay — {formatPrice(price)}
    </Link>
  );
}
