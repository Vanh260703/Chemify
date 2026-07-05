"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Check,
  Copy,
  ShieldCheck,
  BookOpen,
  Loader2,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";
import type { YearlyCourseDetail } from "@/types/course";
import { useMockConfirmPayment } from "@/hooks/useOrder";
import { useAuthStore } from "@/stores/userStore";
import { showToast } from "@/lib/toast";
import { formatPrice } from "@/lib/format";

const BANK = {
  id: "MB",
  number: "034688888888",
  name: "PHAM TIEN THANG",
  shortName: "MB Bank",
};

const QR_TTL = 15 * 60; // 15 phút tính bằng giây

function generateOrderCode(targetYear: string) {
  return `HOACHEM ${targetYear.toUpperCase()} ${Date.now().toString(36).slice(-5).toUpperCase()}`;
}

function formatCountdown(secs: number) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function CopyField({
  label,
  value,
  highlight = false,
  disabled = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  disabled?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (disabled) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition ${
        highlight ? "bg-amber-50" : "bg-slate-50"
      } ${disabled ? "opacity-40" : ""}`}
    >
      <div className="min-w-0">
        <p className={`text-xs ${highlight ? "text-amber-600" : "text-slate-400"}`}>{label}</p>
        <p
          className={`mt-0.5 truncate font-semibold ${
            highlight ? "font-mono text-amber-800" : "text-ink"
          }`}
        >
          {value}
        </p>
      </div>
      <button
        onClick={copy}
        disabled={disabled}
        title="Sao chép"
        className={`flex-none rounded-lg p-2 transition ${
          highlight
            ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
            : "bg-white text-slate-400 hover:text-brand"
        } disabled:cursor-not-allowed`}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
}

export default function CheckoutView({ course }: { course: YearlyCourseDetail }) {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const accessToken = useAuthStore((s) => s.accessToken);
  const router = useRouter();
  const confirm = useMockConfirmPayment();

  const [orderCode, setOrderCode] = useState(() => generateOrderCode(course.targetYear));
  const [timeLeft, setTimeLeft] = useState(QR_TTL);
  const isExpired = timeLeft <= 0;

  // Đếm ngược mỗi giây
  useEffect(() => {
    if (isExpired) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [isExpired]);

  const regenerate = useCallback(() => {
    setOrderCode(generateOrderCode(course.targetYear));
    setTimeLeft(QR_TTL);
  }, [course.targetYear]);

  const qrUrl = `https://img.vietqr.io/image/${BANK.id}-${BANK.number}-qr_only.png?amount=${course.price}&addInfo=${encodeURIComponent(orderCode)}&accountName=${encodeURIComponent(BANK.name)}`;

  const isEnrolled = !!user?.enrollments?.some((e) => e.courseId === course.id);
  const totalLessons = course.subCourses
    .flatMap((sc) => sc.topics.flatMap((t) => t.lessons))
    .length;

  const handleConfirm = () => {
    if (!user) {
      showToast.error("Vui lòng đăng nhập để tiếp tục");
      return;
    }
    confirm.mutate(
      { courseId: course.id, userId: user.id },
      {
        onSuccess: ({ user: updatedUser }) => {
          setUser(updatedUser, accessToken ?? "");
          showToast.success("Thanh toán thành công! Chào mừng bạn đến với khoá học 🎉");
          router.push("/");
        },
        onError: (err) => showToast.error(err.message),
      },
    );
  };

  // Màu đồng hồ đếm ngược theo mức độ khẩn cấp
  const timerColor =
    timeLeft > 5 * 60
      ? "text-slate-400"
      : timeLeft > 2 * 60
        ? "text-amber-500"
        : "text-red-500";

  if (isEnrolled) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
          <CheckCircle2 size={32} className="text-brand" />
        </div>
        <h2 className="text-xl font-bold text-ink">Bạn đã sở hữu khoá học này!</h2>
        <p className="text-sm text-slate-500">Vào học ngay hoặc tiếp tục từ bài bạn đang học.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Đến trang học
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-brand"
      >
        <ArrowLeft size={16} /> Quay lại
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-ink">Thanh toán khoá học</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Cột trái: tóm tắt đơn */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div
            className="flex items-end rounded-xl p-5"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--color-brand-darker), var(--color-brand-dark) 55%, var(--color-brand))",
              minHeight: "110px",
            }}
          >
            <div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                Học sinh {course.targetYear.toUpperCase()}
              </span>
              <h2 className="mt-2 text-lg font-bold text-white">{course.title}</h2>
            </div>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-brand">{formatPrice(course.price)}</span>
            <span className="text-sm text-slate-400">/ 1 năm học</span>
          </div>

          <p className="mt-2 text-sm text-slate-500">{course.description}</p>

          <ul className="mt-5 space-y-2.5">
            {course.subCourses.map((sc) => {
              const count = sc.topics.reduce((n, t) => n + t.lessons.length, 0);
              return (
                <li key={sc.id} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Check size={15} className="flex-none text-brand" />
                  <span>
                    {sc.title} <span className="text-slate-400">({count} bài)</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-ground px-3 py-1.5 text-xs text-slate-600">
              <BookOpen size={13} className="text-brand" /> {totalLessons} bài giảng
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-ground px-3 py-1.5 text-xs text-slate-600">
              <ShieldCheck size={13} className="text-brand" /> Bảo hành hoàn tiền 7 ngày
            </span>
          </div>
        </div>

        {/* Cột phải: QR thanh toán */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            {/* Header + đồng hồ */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Quét mã để thanh toán
                </p>
                <p className="mt-0.5 text-2xl font-bold text-ink">{formatPrice(course.price)}</p>
              </div>
              <div className={`flex items-center gap-1.5 text-sm font-semibold tabular-nums ${timerColor}`}>
                <Clock size={15} />
                {isExpired ? "Hết hạn" : formatCountdown(timeLeft)}
              </div>
            </div>

            {/* QR Code — blur khi hết hạn */}
            <div className="relative mx-auto mt-5 w-fit">
              <div
                className={`rounded-2xl border-2 border-slate-100 bg-white p-3 shadow-sm transition-all duration-300 ${
                  isExpired ? "blur-sm" : ""
                }`}
              >
                <Image
                  src={qrUrl}
                  alt="QR thanh toán VietQR"
                  width={220}
                  height={220}
                  className="block"
                  unoptimized
                />
              </div>

              {/* Overlay hết hạn */}
              {isExpired && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/80">
                  <p className="text-sm font-semibold text-slate-600">Mã QR đã hết hạn</p>
                  <button
                    onClick={regenerate}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
                  >
                    <RefreshCw size={14} /> Tạo mã mới
                  </button>
                </div>
              )}
            </div>

            {/* Tên ngân hàng */}
            <p className="mt-4 text-center text-sm font-semibold text-slate-500">
              {BANK.shortName} · {BANK.number}
            </p>
            <p className="text-center text-xs text-slate-400">{BANK.name}</p>

            {/* Thông tin copy */}
            <div className="mt-5 space-y-2">
              <CopyField label="Số tài khoản" value={BANK.number} disabled={isExpired} />
              <CopyField label="Số tiền" value={formatPrice(course.price)} disabled={isExpired} />
              <CopyField
                label="Nội dung chuyển khoản"
                value={orderCode}
                highlight
                disabled={isExpired}
              />
            </div>

            {!isExpired && (
              <p className="mt-3 text-center text-[11px] leading-relaxed text-amber-600">
                ⚠️ Nhập đúng nội dung chuyển khoản để hệ thống tự xác nhận.
              </p>
            )}

            {/* Nút xác nhận */}
            <button
              onClick={handleConfirm}
              disabled={confirm.isPending || !user || isExpired}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {confirm.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Đang xác nhận…
                </>
              ) : (
                <>
                  <Check size={16} /> Tôi đã chuyển khoản
                </>
              )}
            </button>

            {!user && (
              <p className="mt-3 text-center text-xs text-slate-400">
                Vui lòng{" "}
                <Link href="/auth/login" className="text-brand underline">
                  đăng nhập
                </Link>{" "}
                trước khi thanh toán.
              </p>
            )}

            <p className="mt-2 text-center text-[11px] text-slate-300">
              Demo mode — nhấn để được cấp quyền truy cập ngay
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Hỗ trợ thanh toán</p>
            <p className="mt-1 text-sm text-slate-600">
              Liên hệ thầy nếu cần hỗ trợ:{" "}
              <span className="font-semibold text-ink">0900 000 000</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
