import { ApiError } from "./auth";

export interface WatchSession {
  playbackUrl: string;
  viewsRemaining: number | null; // null = không giới hạn (bài học thử)
  resumeAtSeconds: number;
  isCompleted: boolean;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(json?.message ?? "Có lỗi xảy ra, vui lòng thử lại", res.status);
  return json as T;
}

/** Tiến độ của user theo từng bài: lessonId → { viewCount, isCompleted } */
export type LessonProgressMap = Record<string, { viewCount: number; isCompleted: boolean }>;

export const lessonsApi = {
  /** Xin link xem 1 bài — BE check đã mua + còn lượt, trừ 1 lượt */
  watchSession: (lessonId: string, userId?: string) =>
    post<WatchSession>(`/api/lessons/${lessonId}/watch-session`, { userId }),

  /** Lấy tiến độ (lượt đã xem) của tất cả bài trong 1 khoá nhỏ */
  subCourseProgress: async (subCourseId: string, userId: string): Promise<LessonProgressMap> => {
    const res = await fetch(`/api/sub-courses/${subCourseId}/progress?userId=${userId}`);
    const json = await res.json();
    return json.progress as LessonProgressMap;
  },

  /** Báo tiến độ — completed do client tính theo thời lượng video thực */
  reportProgress: (lessonId: string, userId: string, positionSec: number, completed: boolean) =>
    post<{ isCompleted: boolean }>(`/api/lessons/${lessonId}/progress`, {
      userId,
      positionSec,
      completed,
    }),
};
