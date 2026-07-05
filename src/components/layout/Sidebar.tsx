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

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="px-5 py-5">
        <Logo tone="light" />
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {items.map(({ href, label, icon: Icon }, i) => {
          const active = href === "/" && pathname === "/";
          return (
            <Link
              key={i}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-brand/10 text-brand" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={19} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
