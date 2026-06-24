import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types/user";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  setUser: (user: User, accessToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      setUser: (user, accessToken) => set({ user, accessToken }),
      logout: () => set({ user: null, accessToken: null }),
    }),
    {
      name: "hoa-auth", // key trong localStorage
      // Tránh lệch hydration giữa server/client của Next — rehydrate thủ công
      // qua <StoreHydrator /> sau khi mount.
      skipHydration: true,
    },
  ),
);
