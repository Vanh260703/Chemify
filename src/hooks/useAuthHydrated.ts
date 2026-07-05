"use client";

import { useSyncExternalStore } from "react";
import { useAuthStore } from "@/stores/userStore";

/**
 * true sau khi zustand persist đã rehydrate xong từ localStorage.
 * Dùng để tránh nháy UI "chưa đăng nhập" ở các trang cần đăng nhập,
 * vì store bật `skipHydration` (rehydrate thủ công qua <StoreHydrator />).
 *
 * useSyncExternalStore: subscribe vào trạng thái hydrate của store,
 * server snapshot luôn false (không chạm persist khi SSR).
 */
export function useAuthHydrated(): boolean {
  return useSyncExternalStore(
    (onChange) => useAuthStore.persist.onFinishHydration(onChange),
    () => useAuthStore.persist.hasHydrated(),
    () => false,
  );
}
