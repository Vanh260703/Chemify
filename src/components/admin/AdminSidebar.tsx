"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Receipt,
  UserCog,
  ArrowLeft,
} from "lucide-react";
import type { UserRole } from "@/types/user";
import { useAuthStore } from "@/stores/userStore";

// roles: role nào được thấy mục này. Trợ giảng chỉ có Tổng quan / Khoá học / Học sinh.
type NavItem = {
  href: string;
  label: string;
  icon: typeof Users;
  exact?: boolean;
  roles: UserRole[];
};
const items: NavItem[] = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard, exact: true, roles: ["admin", "teacher"] },
  { href: "/admin/khoa-hoc", label: "Khoá học", icon: GraduationCap, roles: ["admin", "teacher"] },
  { href: "/admin/hoc-sinh", label: "Học sinh", icon: Users, roles: ["admin", "teacher"] },
  { href: "/admin/don-hang", label: "Đơn hàng", icon: Receipt, roles: ["admin"] },
  { href: "/admin/nhan-su", label: "Nhân sự", icon: UserCog, roles: ["admin"] },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const role = useAuthStore((s) => s.user?.role);
  const visibleItems = items.filter((it) => role && it.roles.includes(role));

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-brand-darker text-white lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand ring-1 ring-inset ring-white/20">
          <span className="text-base font-bold">Hh</span>
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold">Hoá Học Online</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-mint">
            {role === "teacher" ? "Trang trợ giảng" : "Trang quản trị"}
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {visibleItems.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={18} /> Về trang học
        </Link>
      </div>
    </aside>
  );
}
