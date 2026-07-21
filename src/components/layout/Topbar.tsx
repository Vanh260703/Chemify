"use client";

import Link from "next/link";
import { LayoutDashboard, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import { useSidebarStore } from "@/stores/sidebarStore";
import Logo from "@/components/ui/Logo";
import UserMenu from "@/components/layout/UserMenu";

export default function Topbar() {
  const user = useAuthStore((s) => s.user);
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggleSidebar = useSidebarStore((s) => s.toggle);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-5 backdrop-blur">
      {/* Logo chỉ hiện trên mobile (desktop đã có ở sidebar) */}
      <div className="lg:hidden">
        <Logo tone="light" />
      </div>
      {/* Nút thu gọn/mở rộng sidebar — chỉ desktop (mobile không có sidebar) */}
      <button
        type="button"
        onClick={toggleSidebar}
        title={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
        aria-label={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
        className="hidden h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-ink lg:grid"
      >
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
      </button>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            {(user.role === "admin" || user.role === "teacher") && (
              <Link
                href="/admin"
                title={user.role === "teacher" ? "Khu trợ giảng" : "Trang quản trị"}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand/10 px-3 text-sm font-semibold text-brand transition hover:bg-brand/20"
              >
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">
                  {user.role === "teacher" ? "Khu trợ giảng" : "Trang quản trị"}
                </span>
              </Link>
            )}
            <UserMenu />
          </>
        ) : (
          <>
            <Link
              href="/auth/register"
              className="inline-flex h-10 items-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-ink transition hover:bg-slate-50"
            >
              Đăng ký
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex h-10 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Đăng nhập
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
