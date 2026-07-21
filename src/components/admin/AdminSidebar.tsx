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
  Wallet2,
} from "lucide-react";
import type { UserRole } from "@/types/user";
import { useAuthStore } from "@/stores/userStore";
import { useSidebarStore } from "@/stores/sidebarStore";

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
  { href: "/admin/doi-soat", label: "Đối soát tiền", icon: Wallet2, roles: ["admin"] },
  { href: "/admin/nhan-su", label: "Nhân sự", icon: UserCog, roles: ["admin"] },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const role = useAuthStore((s) => s.user?.role);
  const visibleItems = items.filter((it) => role && it.roles.includes(role));
  const collapsed = useSidebarStore((s) => s.collapsed);

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col bg-brand-darker text-white transition-[width] duration-300 ease-in-out lg:flex ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      <div className={`flex items-center gap-2.5 py-5 ${collapsed ? "justify-center px-3" : "px-5"}`}>
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand ring-1 ring-inset ring-white/20">
          <span className="text-base font-bold">Hh</span>
        </div>
        <div
          className={`overflow-hidden whitespace-nowrap leading-tight transition-all duration-300 ease-in-out ${
            collapsed ? "max-w-0 opacity-0" : "max-w-40 opacity-100"
          }`}
        >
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
              title={label}
              className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                collapsed ? "justify-center" : ""
              } ${
                active
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span
                className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                  collapsed ? "ml-0 max-w-0 opacity-0" : "ml-3 max-w-40 opacity-100"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4">
        <Link
          href="/"
          title="Về trang học"
          className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <ArrowLeft size={18} className="shrink-0" />
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
              collapsed ? "ml-0 max-w-0 opacity-0" : "ml-3 max-w-40 opacity-100"
            }`}
          >
            Về trang học
          </span>
        </Link>
      </div>
    </aside>
  );
}
