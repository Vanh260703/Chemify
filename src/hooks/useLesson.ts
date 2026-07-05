import { useQuery, useMutation } from "@tanstack/react-query";
import { lessonsApi } from "@/lib/api/lessons";
import { useAuthStore } from "@/stores/userStore";

/**
 * Xin phiên xem khi vào bài (useQuery — tự chạy khi vào trang / đổi bài).
 * staleTime/gcTime 15 phút = "grace window": vào lại cùng bài trong 15p
 * không gọi lại watch-session (không trừ thêm lượt).
 */
export function useWatchSession(lessonId: string) {
  const user = useAuthStore((s) => s.user);
  return useQuery({
    queryKey: ["watch-session", lessonId, user?.id ?? "anon"],
    queryFn: () => lessonsApi.watchSession(lessonId, user?.id),
    staleTime: 1000 * 60 * 15,
    gcTime: 1000 * 60 * 15,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

/** Tiến độ (lượt đã xem) của tất cả bài trong 1 khoá nhỏ — để hiện ngoài danh sách */
export function useSubCourseProgress(subCourseId: string) {
  const user = useAuthStore((s) => s.user);
  return useQuery({
    queryKey: ["sub-progress", subCourseId, user?.id],
    queryFn: () => lessonsApi.subCourseProgress(subCourseId, user!.id),
    enabled: !!user,
    staleTime: 0, // luôn lấy mới khi quay lại trang → số lượt cập nhật
  });
}

/** Báo tiến độ xem (vị trí + đã đạt 80% chưa) */
export function useReportProgress(lessonId: string) {
  const user = useAuthStore((s) => s.user);
  return useMutation({
    mutationFn: (vars: { positionSec: number; completed: boolean }) =>
      lessonsApi.reportProgress(lessonId, user?.id ?? "", vars.positionSec, vars.completed),
  });
}
