import type { ID, ISODate } from "./common";

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";
export type PaymentMethod = "sepay" | "mock";

export interface Order {
  id: ID;
  orderCode: string; // vd "HOACHEM-20260620-A1B2"
  userId: ID;
  courseId: ID;
  amount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  sepayTxId?: string;
  /** Transaction (direction: in) đã reconcile — cấp paid. Null khi chưa có tiền vào */
  paymentTxId?: ID;
  /** Transaction (direction: out) đã reconcile — cấp refunded. Null khi chưa hoàn */
  refundTxId?: ID;
  paidAt?: ISODate;
  /** Đặt khi tx out reconcile thành công */
  refundedAt?: ISODate;
  createdAt?: ISODate;
  updatedAt?: ISODate;
}
