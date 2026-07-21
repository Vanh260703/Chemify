"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { adminApi } from "@/lib/api/admin";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";
import type { SubCourse, Topic, Lesson, YearlyCourseDetail } from "@/types/course";
import type { PaymentTransaction, PaymentTransactionDetail } from "@/types/payment-transaction";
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

export function useConfirmOrder() {
  return useMutation<{ order: Order }, Error, string>({
    mutationFn: (orderId) => adminApi.confirmOrder(orderId),
  });
}

export function useCreateStaff() {
  return useMutation<{ user: User }, Error, CreateStaffFormData>({
    mutationFn: (data) => adminApi.createStaff(data),
  });
}

export function useCreateCourse() {
  return useMutation<{ course: YearlyCourseDetail }, Error, CourseFormData>({
    mutationFn: (data) => adminApi.createCourse(data),
  });
}

export function useUpdateCourse() {
  return useMutation<{ course: YearlyCourseDetail }, Error, { courseId: string; data: CourseFormData }>({
    mutationFn: ({ courseId, data }) => adminApi.updateCourse(courseId, data),
  });
}

export function useCreateSubCourse() {
  return useMutation<{ subCourse: SubCourse }, Error, { courseId: string; data: SubCourseFormData }>({
    mutationFn: ({ courseId, data }) => adminApi.createSubCourse(courseId, data),
  });
}

export function useCreateTopic() {
  return useMutation<{ topic: Topic }, Error, { subCourseId: string; data: TopicFormData }>({
    mutationFn: ({ subCourseId, data }) => adminApi.createTopic(subCourseId, data),
  });
}

export function useCreateLesson() {
  return useMutation<{ lesson: Lesson }, Error, { topicId: string; data: LessonFormData }>({
    mutationFn: ({ topicId, data }) => adminApi.createLesson(topicId, data),
  });
}

export function useUpdateLesson() {
  return useMutation<{ lesson: Lesson }, Error, { lessonId: string; data: LessonFormData }>({
    mutationFn: ({ lessonId, data }) => adminApi.updateLesson(lessonId, data),
  });
}

/** Chi tiết 1 giao dịch đối soát (gồm rawPayload + gợi ý order) — chỉ gọi khi mở modal xử lý */
export function usePaymentTransactionDetail(id: string | null) {
  return useQuery<{ transaction: PaymentTransactionDetail }, Error>({
    queryKey: ["admin", "payment-transaction", id],
    queryFn: () => adminApi.getPaymentTransaction(id as string),
    enabled: !!id,
  });
}

export function useMatchPaymentTransaction() {
  return useMutation<
    { transaction: PaymentTransaction; order: Order },
    Error,
    { id: string; data: MatchTransactionFormData }
  >({
    mutationFn: ({ id, data }) => adminApi.matchPaymentTransaction(id, data),
  });
}

export function useIgnorePaymentTransaction() {
  return useMutation<
    { transaction: PaymentTransaction },
    Error,
    { id: string; data: IgnoreTransactionFormData }
  >({
    mutationFn: ({ id, data }) => adminApi.ignorePaymentTransaction(id, data),
  });
}
