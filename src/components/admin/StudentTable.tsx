"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Users, ChevronRight } from "lucide-react";
import { formatDate } from "@/lib/format";

interface StudentRow {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  createdAt?: string;
  courses: string[];
  progress: { done: number; total: number; percent: number };
}

export default function StudentTable({ students }: { students: StudentRow[] }) {
  const [q, setQ] = useState("");
  const router = useRouter();

  const filtered = students.filter((s) => {
    const kw = q.trim().toLowerCase();
    if (!kw) return true;
    return (
      s.fullName.toLowerCase().includes(kw) ||
      s.email.toLowerCase().includes(kw) ||
      (s.phone ?? "").includes(kw)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Học sinh</h1>
          <p className="mt-1 text-sm text-slate-500">{students.length} học sinh trong hệ thống.</p>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm theo tên, email, SĐT…"
            className="h-10 w-72 rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-semibold">Học sinh</th>
                <th className="px-5 py-3 font-semibold">Liên hệ</th>
                <th className="px-5 py-3 font-semibold">Khoá đã mua</th>
                <th className="px-5 py-3 font-semibold">Tiến độ</th>
                <th className="px-5 py-3 font-semibold">Tham gia</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((s) => (
                <tr
                  key={s.id}
                  onClick={() => router.push(`/admin/hoc-sinh/${s.id}`)}
                  className="cursor-pointer transition hover:bg-slate-50/60"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                        {s.fullName.charAt(0)}
                      </span>
                      <span className="font-medium text-ink">{s.fullName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-slate-600">{s.email}</p>
                    <p className="text-xs text-slate-400">{s.phone ?? "—"}</p>
                  </td>
                  <td className="px-5 py-3">
                    {s.courses.length === 0 ? (
                      <span className="text-xs text-slate-400">Chưa mua</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {s.courses.map((c) => (
                          <span
                            key={c}
                            className="rounded-md bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {s.progress.total === 0 ? (
                      <span className="text-xs text-slate-400">—</span>
                    ) : (
                      <div className="w-32">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-ink">{s.progress.percent}%</span>
                          <span className="text-slate-400">
                            {s.progress.done}/{s.progress.total} bài
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-brand transition-all"
                            style={{ width: `${s.progress.percent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(s.createdAt)}</td>
                  <td className="px-5 py-3 text-right">
                    <ChevronRight size={16} className="text-slate-300" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-12 text-slate-400">
            <Users size={28} />
            <p className="text-sm">Không tìm thấy học sinh nào.</p>
          </div>
        )}
      </div>
    </div>
  );
}
