"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import Button from "@/components/ui/Button";
import { showToast } from "@/lib/toast";

export default function AuthStatus() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  if (!user) {
    return (
      <Link
        href="/auth/login"
        className="inline-flex h-12 items-center justify-center rounded-xl bg-brand px-8 text-sm font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-dark"
      >
        Tới trang đăng nhập
      </Link>
    );
  }

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-center">
        <p className="text-sm text-slate-500">Đang đăng nhập</p>
        <p className="mt-0.5 font-semibold text-ink">{user.fullName}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-brand">
          {user.role === "admin" ? "Giáo viên" : "Học sinh"}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          logout();
          showToast.success("Đã đăng xuất");
        }}
      >
        <LogOut size={18} />
        Đăng xuất
      </Button>
    </div>
  );
}
