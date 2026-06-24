"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/userStore";

/** Rehydrate zustand store từ localStorage sau khi mount (tránh lệch SSR) */
export default function StoreHydrator() {
  useEffect(() => {
    useAuthStore.persist.rehydrate();
  }, []);

  return null;
}
