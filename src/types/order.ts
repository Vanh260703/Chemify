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
  paidAt?: ISODate;
  createdAt?: ISODate;
  updatedAt?: ISODate;
}
