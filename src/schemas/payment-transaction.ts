import { z } from "zod";

/**
 * Form admin gán tay 1 giao dịch treo (suspense) vào 1 đơn hàng cụ thể.
 * enrollmentRevoked chỉ có ý nghĩa khi giao dịch là tiền ra (direction: out) —
 * UI ẩn/hiện checkbox này tuỳ chiều, nhưng field vẫn optional ở schema chung.
 */
export const matchTransactionSchema = z.object({
  orderId: z.string().min(1, "Vui lòng chọn đơn hàng để khớp"),
  enrollmentRevoked: z.boolean().optional().default(false),
  note: z.string().optional(),
});
export type MatchTransactionFormData = z.infer<typeof matchTransactionSchema>;

/** Form admin đánh dấu 1 giao dịch "không liên quan mua/hoàn khoá" — note bắt buộc */
export const ignoreTransactionSchema = z.object({
  note: z.string().min(5, "Vui lòng ghi rõ khoản tiền này thực chất là gì (tối thiểu 5 ký tự)"),
});
export type IgnoreTransactionFormData = z.infer<typeof ignoreTransactionSchema>;
