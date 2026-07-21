import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
  collapsed: boolean;
  toggle: () => void;
  setCollapsed: (collapsed: boolean) => void;
}

/**
 * Trạng thái thu gọn/mở rộng sidebar — dùng chung cho sidebar khu học sinh
 * (`components/layout/Sidebar.tsx`) và khu quản trị (`components/admin/AdminSidebar.tsx`).
 * Lưu vào localStorage để nhớ lựa chọn qua các lần điều hướng & reload trang.
 */
export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      collapsed: false,
      toggle: () => set((s) => ({ collapsed: !s.collapsed })),
      setCollapsed: (collapsed) => set({ collapsed }),
    }),
    {
      name: "hoa-sidebar", // key trong localStorage
      // Tránh lệch hydration giữa server/client của Next — rehydrate thủ công
      // qua <StoreHydrator /> sau khi mount (giống stores/userStore.ts).
      skipHydration: true,
    },
  ),
);
