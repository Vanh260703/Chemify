import { ApiError } from "./auth";
import type { User } from "@/types/user";

export const ordersApi = {
  mockConfirm: async (courseId: string, userId: string): Promise<{ user: User }> => {
    const res = await fetch("/api/orders/mock-confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, userId }),
    });
    const data = await res.json();
    if (!res.ok) throw new ApiError(data.message ?? "Xác nhận thất bại", res.status);
    return data;
  },
};
