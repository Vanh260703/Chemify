import { ApiError } from "./auth";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";
import type { SubCourse, Topic, Lesson, YearlyCourseDetail } from "@/types/course";
import type {
  PaymentTransactionListItem,
  PaymentTransactionDetail,
  PaymentTransaction,
} from "@/types/payment-transaction";
import type { CreateStaffFormData } from "@/schemas/admin";
import type {
  CourseFormData,
  SubCourseFormData,
  TopicFormData,
  LessonFormData,
} from "@/schemas/course";
import type {
  MatchTransactionFormData,
  IgnoreTransactionFormData,
} from "@/schemas/payment-transaction";

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(json?.message ?? "Có lỗi xảy ra", res.status);
  return json as T;
}

const get = <T>(path: string) => request<T>("GET", path);
const post = <T>(path: string, body?: unknown) => request<T>("POST", path, body);
const patch = <T>(path: string, body?: unknown) => request<T>("PATCH", path, body);

export const adminApi = {
  /** Xác nhận đã nhận tiền cho 1 đơn → cấp quyền học sinh */
  confirmOrder: (orderId: string) =>
    post<{ order: Order }>(`/api/admin/orders/${orderId}/confirm`),

  /** Tạo tài khoản trợ giảng */
  createStaff: (data: CreateStaffFormData) =>
    post<{ user: User }>("/api/admin/staff", data),

  /** Tạo khoá năm mới (nháp) */
  createCourse: (data: CourseFormData) =>
    post<{ course: YearlyCourseDetail }>("/api/admin/courses", data),

  /** Sửa metadata khoá năm (giá / mô tả / xuất bản) */
  updateCourse: (courseId: string, data: CourseFormData) =>
    patch<{ course: YearlyCourseDetail }>(`/api/admin/courses/${courseId}`, data),

  /** Thêm khoá nhỏ vào 1 khoá năm */
  createSubCourse: (courseId: string, data: SubCourseFormData) =>
    post<{ subCourse: SubCourse }>("/api/admin/sub-courses", { courseId, ...data }),

  /** Thêm chuyên đề vào 1 khoá nhỏ */
  createTopic: (subCourseId: string, data: TopicFormData) =>
    post<{ topic: Topic }>("/api/admin/topics", { subCourseId, ...data }),

  /** Thêm bài giảng vào 1 chương */
  createLesson: (topicId: string, data: LessonFormData) =>
    post<{ lesson: Lesson }>("/api/admin/lessons", { topicId, ...data }),

  /** Sửa 1 bài giảng (gồm cả các file PDF) */
  updateLesson: (lessonId: string, data: LessonFormData) =>
    patch<{ lesson: Lesson }>(`/api/admin/lessons/${lessonId}`, data),

  /** Danh sách giao dịch đối soát (suspense 2 chiều) — lọc theo status/direction */
  listPaymentTransactions: (params?: { status?: string; direction?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set("status", params.status);
    if (params?.direction) qs.set("direction", params.direction);
    const query = qs.toString();
    return get<{ transactions: PaymentTransactionListItem[] }>(
      `/api/admin/payment-transactions${query ? `?${query}` : ""}`,
    );
  },

  /** Chi tiết 1 giao dịch — gồm rawPayload + gợi ý order khớp để chọn nhanh */
  getPaymentTransaction: (id: string) =>
    get<{ transaction: PaymentTransactionDetail }>(`/api/admin/payment-transactions/${id}`),

  /** Gán tay giao dịch treo vào 1 đơn hàng — reconcile ngay (in→paid+enrollment, out→refunded) */
  matchPaymentTransaction: (id: string, data: MatchTransactionFormData) =>
    post<{ transaction: PaymentTransaction; order: Order }>(
      `/api/admin/payment-transactions/${id}/match`,
      data,
    ),

  /** Đánh dấu giao dịch không liên quan mua/hoàn khoá */
  ignorePaymentTransaction: (id: string, data: IgnoreTransactionFormData) =>
    post<{ transaction: PaymentTransaction }>(
      `/api/admin/payment-transactions/${id}/ignore`,
      data,
    ),
};
