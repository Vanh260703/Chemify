"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Mail,
  Phone,
  Link2,
  CalendarDays,
  ShieldCheck,
  GraduationCap,
  Pencil,
  AtSign,
} from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import { useAuthHydrated } from "@/hooks/useAuthHydrated";
import { formatDate } from "@/lib/format";
import ProfileForm from "@/components/profile/ProfileForm";

const ROLE_LABEL: Record<string, string> = {
  admin: "Giáo viên",
  teacher: "Trợ giảng",
  student: "Học sinh",
};

export default function ProfileView() {
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);
  const [editing, setEditing] = useState(false);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center text-sm text-slate-400">
        Đang tải…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-5 py-16 text-center">
        <p className="text-lg font-semibold text-ink">Bạn chưa đăng nhập</p>
        <p className="mt-1 text-sm text-slate-500">Đăng nhập để xem hồ sơ của bạn.</p>
        <Link
          href="/auth/login"
          className="mt-5 inline-flex h-10 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Đăng nhập
        </Link>
      </div>
    );
  }

  const initial = user.fullName.trim().charAt(0).toUpperCase() || "?";
  const enrollmentCount = user.enrollments?.length ?? 0;

  const rows: { icon: typeof Mail; label: string; value: ReactNode }[] = [
    // Trợ giảng có tên đăng nhập riêng (hệ thống cấp) — email chỉ để liên hệ
    ...(user.username
      ? [{ icon: AtSign, label: "Tên đăng nhập", value: user.username as ReactNode }]
      : []),
    { icon: Mail, label: "Email", value: user.email },
    { icon: Phone, label: "Số điện thoại", value: user.phone || "Chưa cập nhật" },
    {
      icon: Link2,
      label: "Facebook",
      value: user.facebook ? (
        <a
          href={user.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate text-brand hover:underline"
        >
          {user.facebook}
        </a>
      ) : (
        "Chưa cập nhật"
      ),
    },
    { icon: ShieldCheck, label: "Vai trò", value: ROLE_LABEL[user.role] ?? "Học sinh" },
    { icon: CalendarDays, label: "Tham gia từ", value: formatDate(user.createdAt) },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Hồ sơ của tôi</h1>
        {!editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <Pencil size={16} />
            Cập nhật thông tin
          </button>
        )}
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-4 border-b border-slate-100 bg-gradient-to-r from-brand/5 to-transparent px-6 py-6">
          <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-brand/10 text-2xl font-bold text-brand">
            {user.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.avatar} alt="" className="h-full w-full object-cover" />
            ) : (
              initial
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xl font-bold text-ink">{user.fullName}</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-brand">
              {ROLE_LABEL[user.role] ?? "Học sinh"}
            </p>
          </div>
        </div>

        {editing ? (
          <ProfileForm user={user} onDone={() => setEditing(false)} />
        ) : (
          <dl className="divide-y divide-slate-100">
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 px-6 py-4">
                <Icon size={18} className="shrink-0 text-slate-400" />
                <dt className="w-32 shrink-0 text-sm text-slate-500">{label}</dt>
                <dd className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <Link
        href="/khoa-hoc-cua-toi"
        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-5 transition hover:border-brand/40 hover:bg-brand/5"
      >
        <span className="flex items-center gap-3">
          <GraduationCap size={20} className="text-brand" />
          <span className="text-sm font-semibold text-ink">Khoá học đã mua</span>
        </span>
        <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
          {enrollmentCount} khoá
        </span>
      </Link>
    </div>
  );
}
