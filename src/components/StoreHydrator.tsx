"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/userStore";
import { useSidebarStore } from "@/stores/sidebarStore";

/** Rehydrate các zustand store persist từ localStorage sau khi mount (tránh lệch SSR) */
export default function StoreHydrator() {
  useEffect(() => {
    useAuthStore.persist.rehydrate();
    useSidebarStore.persist.rehydrate();
  }, []);

  return null;
}
