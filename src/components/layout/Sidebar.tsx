"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Route,
  PenSquare,
  GraduationCap,
  CalendarDays,
  BookOpen,
  NotebookText,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useSidebarStore } from "@/stores/sidebarStore";

// Sidebar tối giản — các mục ngoài "Trang chủ" là placeholder (#) cho tới khi có trang
const items = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "#", label: "Lộ trình học tập", icon: Route },
  { href: "#", label: "Thi Online", icon: PenSquare },
  { href: "#", label: "Khoá học", icon: GraduationCap },
  { href: "#", label: "Lịch Livestream", icon: CalendarDays },
  { href: "#", label: "Tài liệu", icon: BookOpen },
  { href: "#", label: "Tóm tắt lý thuyết", icon: NotebookText },
];

export default function Sidebar() {
  const pathname = usePathname();
  const collapsed = useSidebarStore((s) => s.collapsed);

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-300 ease-in-out lg:flex ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div className={`flex items-center py-5 ${collapsed ? "justify-center px-3" : "px-5"}`}>
        <Logo tone="light" collapsed={collapsed} />
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {items.map(({ href, label, icon: Icon }, i) => {
          const active = href === "/" && pathname === "/";
          return (
            <Link
              key={i}
              href={href}
              title={label}
              className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                collapsed ? "justify-center" : ""
              } ${active ? "bg-brand/10 text-brand" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <Icon size={19} className="shrink-0" />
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
    </aside>
  );
}
