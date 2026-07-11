"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus, X, Loader2, ShieldCheck, GraduationCap, Mail } from "lucide-react";
import type { UserRole } from "@/types/user";
import { createStaffSchema, type CreateStaffFormData } from "@/schemas/admin";
import { useCreateStaff } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import { formatDate } from "@/lib/format";

interface StaffRow {
  id: string;
  username?: string; // tên đăng nhập hệ thống cấp — chỉ trợ giảng có
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  createdAt?: string;
}

function RoleBadge({ role }: { role: UserRole }) {
  if (role === "admin") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
        <ShieldCheck size={12} /> Quản trị (Chủ)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
      <GraduationCap size={12} /> Trợ giảng
    </span>
  );
}

export default function StaffManager({ staff }: { staff: StaffRow[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const createStaff = useCreateStaff();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateStaffFormData>({ resolver: zodResolver(createStaffSchema) });

  const onSubmit = (data: CreateStaffFormData) => {
    createStaff.mutate(data, {
      onSuccess: ({ user }) => {
        showToast.success(
          `Đã thêm trợ giảng ${user.fullName}`,
          `Tên đăng nhập "${user.username}" và mật khẩu sẽ được gửi tới ${user.email}`,
        );
        reset();
        setOpen(false);
        router.refresh();
      },
      onError: (err) => showToast.error(err.message),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Nhân sự</h1>
          <p className="mt-1 text-sm text-slate-500">
            Quản trị viên (chủ) và các trợ giảng hỗ trợ vận hành.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          <UserPlus size={16} /> Thêm trợ giảng
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-semibold">Nhân sự</th>
                <th className="px-5 py-3 font-semibold">Liên hệ</th>
                <th className="px-5 py-3 font-semibold">Vai trò</th>
                <th className="px-5 py-3 font-semibold">Tham gia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {staff.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                        {s.fullName.charAt(0)}
                      </span>
                      <div>
                        <p className="font-medium text-ink">{s.fullName}</p>
                        {s.username && (
                          <p className="font-mono text-[11px] text-slate-400" title="Tên đăng nhập">
                            {s.username}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-slate-600">{s.email}</p>
                    <p className="text-xs text-slate-400">{s.phone ?? "—"}</p>
                  </td>
                  <td className="px-5 py-3">
                    <RoleBadge role={s.role} />
                  </td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(s.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal thêm trợ giảng */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">Thêm trợ giảng</h2>
              <button
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">Họ và tên</label>
                <input
                  {...register("fullName")}
                  className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand"
                  placeholder="Nguyễn Văn A"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">Email</label>
                <input
                  {...register("email")}
                  className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand"
                  placeholder="email@demo.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600">
                  Số điện thoại <span className="text-slate-400">(tuỳ chọn)</span>
                </label>
                <input
                  {...register("phone")}
                  className="h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm outline-none focus:border-brand"
                  placeholder="0901234567"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>

              <div className="flex gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs leading-relaxed text-slate-500">
                <Mail size={15} className="mt-0.5 flex-none text-brand" />
                <p>
                  <span className="font-semibold text-slate-600">Không cần nhập mật khẩu.</span> Hệ
                  thống sẽ cấp <span className="font-semibold text-slate-600">tên đăng nhập</span>{" "}
                  (vd gv003) + mật khẩu và gửi vào email trên. Trợ giảng đăng nhập bằng tên đăng
                  nhập; email chỉ dùng để liên hệ.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  disabled={createStaff.isPending}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
                >
                  {createStaff.isPending ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Đang lưu…
                    </>
                  ) : (
                    "Thêm"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
