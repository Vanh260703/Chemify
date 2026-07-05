"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Lock, X } from "lucide-react";
import { useLoginGate } from "@/stores/loginGateStore";

export default function LoginRequiredModal() {
  const open = useLoginGate((s) => s.open);
  const hide = useLoginGate((s) => s.hide);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hide]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={hide} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl"
      >
        <button
          onClick={hide}
          aria-label="Đóng"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100"
        >
          <X size={18} />
        </button>

        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand">
          <Lock size={26} />
        </div>
        <h2 className="mt-4 text-lg font-bold text-ink">Cần đăng nhập để xem</h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Vui lòng đăng nhập hoặc tạo tài khoản để xem bài giảng này.
        </p>

        <div className="mt-6 space-y-2.5">
          <Link
            href="/auth/login"
            onClick={hide}
            className="flex h-11 w-full items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Đăng nhập
          </Link>
          <Link
            href="/auth/register"
            onClick={hide}
            className="flex h-11 w-full items-center justify-center rounded-xl border border-slate-300 text-sm font-semibold text-ink transition hover:bg-slate-50"
          >
            Đăng ký
          </Link>
        </div>
      </div>
    </div>
  );
}
