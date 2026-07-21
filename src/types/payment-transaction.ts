import type { ID, ISODate } from "./common";

/**
 * Sổ quỹ 2 chiều (suspense/tài khoản treo) — mirror DATABASE_SCHEMA.md mục 9.1.
 * Mọi giao dịch chạm tài khoản ngân hàng liên kết SePay (cả tiền vào lẫn tiền ra)
 * đều ghi 1 bản ghi ở đây TRƯỚC khi động vào `orders`.
 */

/** in = tiền vào (mua khoá) · out = tiền ra (hoàn tiền / khoản chi khác lỡ đi qua) */
export type PaymentDirection = "in" | "out";

/** sepay = tự động (webhook/cron) · manual = admin tự nhập khi Sepay sập toàn bộ */
export type PaymentGateway = "sepay" | "manual";

/**
 * unmatched = mặc định, chưa gắn order · matched = đã gán order, chưa reconcile xong (trung gian)
 * reconciled = đã đối soát xong (trạng thái cuối) · ignored = xác định không liên quan mua/hoàn khoá (trạng thái cuối)
 */
export type PaymentTransactionStatus = "unmatched" | "matched" | "reconciled" | "ignored";

export type MatchedBy = "auto" | "admin";

export interface PaymentTransaction {
  id: ID;
  direction: PaymentDirection;
  gateway: PaymentGateway;
  /** Mã giao dịch ngân hàng/SePay — unique, khoá idempotent. Với manual: "MANUAL-{timestamp}" */
  sepayId: string;
  amount: number;
  /** Nội dung chuyển khoản gốc — parse orderCode từ đây */
  transferContent: string;
  /** Số tài khoản đối ứng (người gửi khi in, người nhận khi out) */
  accountNumber: string;
  /** Thời điểm giao dịch ngân hàng thật (KHÔNG phải lúc server xử lý) */
  receivedAt: ISODate;
  status: PaymentTransactionStatus;
  /** Nullable — null khi chưa khớp đơn hoặc khi ignored */
  orderId: ID | null;
  matchedBy: MatchedBy | null;
  matchedAt?: ISODate;
  /** Thời điểm order set paid (in) hoặc refunded (out) */
  reconciledAt?: ISODate;
  /** Chỉ áp dụng khi direction=out và đã reconciled — có thu hồi quyền học kèm lần hoàn này không */
  enrollmentRevoked?: boolean | null;
  /** Ghi chú admin — bắt buộc khi ignored hoặc gateway manual */
  note?: string;
  /** Nullable — null khi tạo từ SePay; set userId admin khi gateway manual */
  createdBy?: ID | null;
  /** Lần gần nhất gửi email cảnh báo admin cho giao dịch unmatched này */
  lastNotifiedAt?: ISODate;
  /** Toàn bộ payload gốc từ SePay — debug khi auto-match sai. Rỗng với gateway manual */
  rawPayload?: Record<string, unknown> | null;
  createdAt: ISODate;
}

/** Dòng trong danh sách — KHÔNG có rawPayload (theo API_ENDPOINTS.md mục 5) */
export type PaymentTransactionListItem = Omit<PaymentTransaction, "rawPayload">;

/** Gợi ý 1 order khớp orderCode/số tiền, hiện ở màn chi tiết để admin chọn nhanh */
export interface SuggestedOrder {
  id: ID;
  orderCode: string;
  amount: number;
  status: string;
  studentName: string;
  courseTitle: string;
}

/** Chi tiết đầy đủ 1 giao dịch — gồm rawPayload + gợi ý order khớp */
export interface PaymentTransactionDetail extends PaymentTransaction {
  suggestedOrders: SuggestedOrder[];
}
