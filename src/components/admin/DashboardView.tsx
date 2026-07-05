"use client";

import Link from "next/link";
import { Wallet, Users, Receipt, GraduationCap, BookOpen, ArrowRight } from "lucide-react";
import type { OrderStatus } from "@/types/order";
import { useAuthStore } from "@/stores/userStore";
import StatCard from "./StatCard";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatPrice, formatPriceShort, formatDate } from "@/lib/format";

type RevenuePoint = { label: string; total: number };

interface DashboardStats {
  revenue: number;
  studentCount: number;
  orderCount: number;
  paidCount: number;
  pendingCount: number;
  courseCount: number;
  enrollmentCount: number;
  revenueByMonth: RevenuePoint[];
}

interface RecentOrder {
  id: string;
  orderCode: string;
  studentName: string;
  courseTitle: string;
  amount: number;
  status: OrderStatus;
  createdAt?: string;
}

export default function DashboardView({
  stats,
  recentOrders,
}: {
  stats: DashboardStats;
  recentOrders: RecentOrder[];
}) {
  const role = useAuthStore((s) => s.user?.role);
  const isTeacher = role === "teacher";
  const maxRevenue = Math.max(...stats.revenueByMonth.map((p) => p.total), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Tổng quan</h1>
        <p className="mt-1 text-sm text-slate-500">
          {isTeacher ? "Số liệu dạy học." : "Số liệu tổng hợp toàn hệ thống."}
        </p>
      </div>

      {/* Thẻ chỉ số — trợ giảng KHÔNG thấy doanh thu / đơn hàng */}
      {isTeacher ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="Học sinh"
            value={stats.studentCount.toString()}
            hint={`${stats.enrollmentCount} lượt ghi danh`}
            accent="sky"
          />
          <StatCard
            icon={GraduationCap}
            label="Khoá đang mở"
            value={stats.courseCount.toString()}
            hint="đang giảng dạy"
            accent="violet"
          />
          <StatCard
            icon={BookOpen}
            label="Lượt ghi danh"
            value={stats.enrollmentCount.toString()}
            hint="học sinh đã mua khoá"
            accent="brand"
          />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Wallet}
            label="Doanh thu"
            value={formatPrice(stats.revenue)}
            hint={`${stats.paidCount} đơn đã thanh toán`}
            accent="brand"
          />
          <StatCard
            icon={Users}
            label="Học sinh"
            value={stats.studentCount.toString()}
            hint={`${stats.enrollmentCount} lượt ghi danh`}
            accent="sky"
          />
          <StatCard
            icon={Receipt}
            label="Đơn chờ xử lý"
            value={stats.pendingCount.toString()}
            hint={`${stats.orderCount} đơn tổng cộng`}
            accent="amber"
          />
          <StatCard
            icon={GraduationCap}
            label="Khoá đang bán"
            value={stats.courseCount.toString()}
            hint="đang mở bán"
            accent="violet"
          />
        </div>
      )}

      {isTeacher ? (
        /* Lối tắt công việc của trợ giảng */
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/admin/khoa-hoc"
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand/40 hover:bg-brand/5"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                <GraduationCap size={20} />
              </span>
              <span>
                <span className="block font-semibold text-ink">Quản lý nội dung</span>
                <span className="text-xs text-slate-500">Thêm/sửa chương, bài giảng, tài liệu</span>
              </span>
            </span>
            <ArrowRight size={16} className="text-slate-400" />
          </Link>
          <Link
            href="/admin/hoc-sinh"
            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand/40 hover:bg-brand/5"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-100 text-sky-600">
                <Users size={20} />
              </span>
              <span>
                <span className="block font-semibold text-ink">Theo dõi học sinh</span>
                <span className="text-xs text-slate-500">Xem tiến độ & hỗ trợ học tập</span>
              </span>
            </span>
            <ArrowRight size={16} className="text-slate-400" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Biểu đồ doanh thu 6 tháng */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-ink">Doanh thu 6 tháng gần nhất</h2>
            <div className="mt-6 flex h-48 items-end justify-between gap-3">
              {stats.revenueByMonth.map((p) => (
                <div key={p.label} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg bg-brand/80 transition-all hover:bg-brand"
                      style={{ height: `${(p.total / maxRevenue) * 100}%` }}
                      title={formatPrice(p.total)}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">{p.label}</span>
                  <span className="text-[11px] font-semibold text-slate-600">
                    {p.total ? formatPriceShort(p.total) : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Đơn hàng gần đây */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-ink">Đơn hàng gần đây</h2>
              <Link
                href="/admin/don-hang"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
              >
                Xem tất cả <ArrowRight size={13} />
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {recentOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{o.studentName}</p>
                    <p className="truncate text-xs text-slate-400">{o.courseTitle}</p>
                  </div>
                  <div className="flex flex-none flex-col items-end gap-1">
                    <span className="text-sm font-semibold text-ink">{formatPrice(o.amount)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">{formatDate(o.createdAt)}</span>
                      <OrderStatusBadge status={o.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
