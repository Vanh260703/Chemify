"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, ShieldAlert, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import { useSidebarStore } from "@/stores/sidebarStore";
import { useAuthHydrated } from "@/hooks/useAuthHydrated";
import { showToast } from "@/lib/toast";
import AdminSidebar from "./AdminSidebar";

// Các mục chỉ dành cho chủ (admin) — trợ giảng bị chặn
const ADMIN_ONLY_PREFIXES = ["/admin/don-hang", "/admin/doi-soat", "/admin/nhan-su"];

/** Khung khu quản trị: cho chủ (admin) + trợ giảng (teacher); lọc quyền theo role. */
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const collapsedSidebar = useSidebarStore((s) => s.collapsed);
  const toggleSidebar = useSidebarStore((s) => s.toggle);
  const pathname = usePathname();
  // Chờ zustand persist rehydrate xong để biết chính xác user (tránh chớp "không có quyền").
  const hydrated = useAuthHydrated();

  if (!hydrated) {
    return (
      <div className="grid min-h-screen place-items-center bg-ground text-sm text-slate-400">
        Đang tải…
      </div>
    );
  }

  const isStaff = user?.role === "admin" || user?.role === "teacher";
  if (!user || !isStaff) {
    return (
      <div className="grid min-h-screen place-items-center bg-ground px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-50">
            <ShieldAlert className="text-red-500" size={30} />
          </div>
          <h2 className="text-lg font-bold text-ink">Không có quyền truy cập</h2>
          <p className="mt-2 text-sm text-slate-500">
            Khu quản trị chỉ dành cho chủ và trợ giảng.
          </p>
          <Link
            href={user ? "/" : "/auth/login"}
            className="mt-5 inline-flex w-full justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            {user ? "Về trang học" : "Đăng nhập"}
          </Link>
        </div>
      </div>
    );
  }

  const isTeacher = user.role === "teacher";
  const roleLabel = user.role === "admin" ? "Quản trị viên" : "Trợ giảng";
  // Trợ giảng vào route chỉ-dành-cho-chủ → chặn (vẫn giữ sidebar để đi mục khác)
  const sectionDenied = isTeacher && ADMIN_ONLY_PREFIXES.some((p) => pathname.startsWith(p));

  return (
    <div className="flex min-h-screen bg-ground">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-5 backdrop-blur">
          <p className="text-sm font-semibold text-ink lg:hidden">
            {isTeacher ? "Trợ giảng" : "Quản trị"}
          </p>
          {/* Nút thu gọn/mở rộng sidebar — chỉ desktop */}
          <button
            type="button"
            onClick={toggleSidebar}
            title={collapsedSidebar ? "Mở rộng menu" : "Thu gọn menu"}
            aria-label={collapsedSidebar ? "Mở rộng menu" : "Thu gọn menu"}
            className="hidden h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-ink lg:grid"
          >
            {collapsedSidebar ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold text-ink">{user.fullName}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                {roleLabel}
              </p>
            </div>
            <button
              onClick={() => {
                logout();
                showToast.success("Đã đăng xuất");
              }}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50"
              aria-label="Đăng xuất"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <main className="flex-1 p-5 lg:p-8">
          {sectionDenied ? (
            <div className="grid min-h-[60vh] place-items-center">
              <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-50">
                  <ShieldAlert className="text-red-500" size={30} />
                </div>
                <h2 className="text-lg font-bold text-ink">Mục này chỉ dành cho chủ</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Trợ giảng không có quyền xem đơn hàng, đối soát tiền và nhân sự.
                </p>
                <Link
                  href="/admin"
                  className="mt-5 inline-flex w-full justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Về tổng quan
                </Link>
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
