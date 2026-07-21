"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Loader2, ArrowDownCircle, ArrowUpCircle, Check, Ban } from "lucide-react";
import {
  matchTransactionSchema,
  ignoreTransactionSchema,
  type MatchTransactionFormData,
  type IgnoreTransactionFormData,
} from "@/schemas/payment-transaction";
import {
  usePaymentTransactionDetail,
  useMatchPaymentTransaction,
  useIgnorePaymentTransaction,
} from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import { formatPrice } from "@/lib/format";
import AdminModal from "@/components/admin/course/AdminModal";
import PaymentTransactionStatusBadge from "./PaymentTransactionStatusBadge";

/** Modal xem chi tiết + xử lý 1 giao dịch treo (khớp đơn hoặc bỏ qua) */
export default function PaymentTransactionActionModal({
  txId,
  onClose,
  onDone,
}: {
  txId: string;
  onClose: () => void;
  onDone: () => void;
}) {
  const { data, isLoading } = usePaymentTransactionDetail(txId);
  const tx = data?.transaction;

  const [mode, setMode] = useState<"match" | "ignore">("match");
  const matchMutation = useMatchPaymentTransaction();
  const ignoreMutation = useIgnorePaymentTransaction();

  // 3 generic vì enrollmentRevoked dùng z.optional().default() (input trước default ≠ output)
  const matchForm = useForm<
    z.input<typeof matchTransactionSchema>,
    unknown,
    MatchTransactionFormData
  >({
    resolver: zodResolver(matchTransactionSchema),
    defaultValues: { orderId: "", enrollmentRevoked: false, note: "" },
  });
  const ignoreForm = useForm<IgnoreTransactionFormData>({
    resolver: zodResolver(ignoreTransactionSchema),
    defaultValues: { note: "" },
  });

  // Khi tải xong chi tiết, chọn sẵn gợi ý đầu tiên (nếu có) để admin bấm khớp nhanh
  useEffect(() => {
    if (tx?.suggestedOrders?.[0]) {
      matchForm.setValue("orderId", tx.suggestedOrders[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tx?.id]);

  const onSubmitMatch = (formData: MatchTransactionFormData) => {
    matchMutation.mutate(
      { id: txId, data: formData },
      {
        onSuccess: () => {
          showToast.success(
            tx?.direction === "out" ? "Đã đối soát tiền hoàn" : "Đã đối soát tiền vào & cấp quyền học",
          );
          onDone();
        },
        onError: (err) => showToast.error(err.message),
      },
    );
  };

  const onSubmitIgnore = (formData: IgnoreTransactionFormData) => {
    ignoreMutation.mutate(
      { id: txId, data: formData },
      {
        onSuccess: () => {
          showToast.success("Đã đánh dấu giao dịch không liên quan mua/hoàn khoá");
          onDone();
        },
        onError: (err) => showToast.error(err.message),
      },
    );
  };

  return (
    <AdminModal title="Chi tiết giao dịch đối soát" onClose={onClose} size="lg">
      {isLoading || !tx ? (
        <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-400">
          <Loader2 size={16} className="animate-spin" /> Đang tải…
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {/* Thông tin gốc giao dịch */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                {tx.direction === "in" ? (
                  <ArrowDownCircle size={16} className="text-brand" />
                ) : (
                  <ArrowUpCircle size={16} className="text-red-500" />
                )}
                {tx.direction === "in" ? "Tiền vào" : "Tiền ra"}
              </span>
              <PaymentTransactionStatusBadge status={tx.status} />
            </div>
            <p className="mt-3 text-2xl font-bold text-ink">{formatPrice(tx.amount)}</p>
            <dl className="mt-3 space-y-1.5 text-xs text-slate-500">
              <div className="flex justify-between gap-3">
                <dt>Nội dung CK</dt>
                <dd className="text-right font-medium text-slate-700">{tx.transferContent}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Số tài khoản</dt>
                <dd className="font-mono text-slate-700">{tx.accountNumber}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Thời điểm nhận</dt>
                <dd className="text-slate-700">{new Date(tx.receivedAt).toLocaleString("vi-VN")}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Kênh</dt>
                <dd className="text-slate-700">{tx.gateway === "sepay" ? "SePay tự động" : "Admin nhập tay"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Mã giao dịch</dt>
                <dd className="font-mono text-slate-700">{tx.sepayId}</dd>
              </div>
            </dl>
            {tx.note && (
              <p className="mt-3 rounded-lg bg-white px-3 py-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-600">Ghi chú:</span> {tx.note}
              </p>
            )}
          </div>

          {tx.status === "unmatched" ? (
            <>
              {/* Chọn hành động: khớp đơn hoặc bỏ qua */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode("match")}
                  className={`flex-1 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    mode === "match"
                      ? "bg-brand text-white"
                      : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Khớp với đơn hàng
                </button>
                <button
                  type="button"
                  onClick={() => setMode("ignore")}
                  className={`flex-1 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    mode === "ignore"
                      ? "bg-red-500 text-white"
                      : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Bỏ qua (không liên quan)
                </button>
              </div>

              {mode === "match" ? (
                <form onSubmit={matchForm.handleSubmit(onSubmitMatch)} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-600">
                      Đơn hàng gợi ý khớp
                    </label>
                    {tx.suggestedOrders.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-slate-300 px-3.5 py-3 text-xs text-slate-400">
                        Không tìm được đơn hàng {tx.direction === "in" ? "đang chờ thanh toán" : "đã thanh toán"}{" "}
                        khớp orderCode/số tiền — kiểm tra lại nội dung chuyển khoản.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {tx.suggestedOrders.map((o) => (
                          <label
                            key={o.id}
                            className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm has-checked:border-brand has-checked:bg-brand/5"
                          >
                            <span className="flex items-center gap-2">
                              <input
                                type="radio"
                                value={o.id}
                                {...matchForm.register("orderId")}
                                className="accent-brand"
                              />
                              <span>
                                <span className="font-mono text-xs text-slate-500">{o.orderCode}</span>
                                <p className="font-medium text-ink">{o.studentName}</p>
                                <p className="text-xs text-slate-400">{o.courseTitle}</p>
                              </span>
                            </span>
                            <span className="font-semibold text-ink">{formatPrice(o.amount)}</span>
                          </label>
                        ))}
                      </div>
                    )}
                    {matchForm.formState.errors.orderId && (
                      <p className="mt-1 text-xs text-red-500">
                        {matchForm.formState.errors.orderId.message}
                      </p>
                    )}
                  </div>

                  {tx.direction === "out" && (
                    <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm">
                      <input
                        type="checkbox"
                        {...matchForm.register("enrollmentRevoked")}
                        className="mt-0.5 accent-brand"
                      />
                      <span>
                        <span className="font-medium text-ink">Thu hồi quyền học kèm lần hoàn này</span>
                        <p className="text-xs text-slate-500">
                          Học sinh sẽ mất quyền truy cập khoá học ngay sau khi đối soát xong.
                        </p>
                      </span>
                    </label>
                  )}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-600">
                      Ghi chú <span className="text-slate-400">(tuỳ chọn)</span>
                    </label>
                    <textarea
                      {...matchForm.register("note")}
                      rows={2}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="Vd: số tiền lệch phí ngân hàng, đã xác minh đúng đơn…"
                    />
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      Huỷ
                    </button>
                    <button
                      type="submit"
                      disabled={matchMutation.isPending || tx.suggestedOrders.length === 0}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
                    >
                      {matchMutation.isPending ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Check size={15} />
                      )}
                      Xác nhận khớp đơn
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={ignoreForm.handleSubmit(onSubmitIgnore)} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-600">
                      Ghi chú <span className="text-slate-400">(bắt buộc)</span>
                    </label>
                    <textarea
                      {...ignoreForm.register("note")}
                      rows={3}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="Vd: chuyển nhầm tài khoản, tiền thuê server lỡ đi qua tài khoản này…"
                    />
                    {ignoreForm.formState.errors.note && (
                      <p className="mt-1 text-xs text-red-500">
                        {ignoreForm.formState.errors.note.message}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      Huỷ
                    </button>
                    <button
                      type="submit"
                      disabled={ignoreMutation.isPending}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
                    >
                      {ignoreMutation.isPending ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Ban size={15} />
                      )}
                      Xác nhận bỏ qua
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <p className="rounded-xl bg-slate-50 px-3.5 py-3 text-xs text-slate-500">
              Giao dịch này đã được xử lý
              {tx.matchedBy && (tx.matchedBy === "auto" ? " tự động" : " thủ công bởi admin")}
              {tx.reconciledAt && ` lúc ${new Date(tx.reconciledAt).toLocaleString("vi-VN")}`} — không
              thể chỉnh sửa lại.
            </p>
          )}
        </div>
      )}
    </AdminModal>
  );
}
