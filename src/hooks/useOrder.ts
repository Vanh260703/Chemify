"use client";

import { useMutation } from "@tanstack/react-query";
import { ordersApi } from "@/lib/api/orders";
import type { User } from "@/types/user";

export function useMockConfirmPayment() {
  return useMutation<{ user: User }, Error, { courseId: string; userId: string }>({
    mutationFn: ({ courseId, userId }) => ordersApi.mockConfirm(courseId, userId),
  });
}
