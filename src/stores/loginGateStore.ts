import { create } from "zustand";

/** Điều khiển modal "Cần đăng nhập" (khi khách bấm xem bài mà chưa đăng nhập) */
interface LoginGateState {
  open: boolean;
  show: () => void;
  hide: () => void;
}

export const useLoginGate = create<LoginGateState>((set) => ({
  open: false,
  show: () => set({ open: true }),
  hide: () => set({ open: false }),
}));
