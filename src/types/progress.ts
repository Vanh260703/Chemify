import type { ID, ISODate } from "./common";

/** Tiến độ học của 1 user với 1 bài giảng */
export interface LessonProgress {
  id: ID;
  userId: ID;
  lessonId: ID;
  yearlyCourseId: ID;
  viewCount: number; // số lượt đã xem
  maxViews: number; // giới hạn (vd 100)
  positionSec: number; // xem dở tới giây nào → "xem tiếp"
  isCompleted: boolean; // true khi positionSec / videoDuration >= 0.8
  completedAt?: ISODate;
  createdAt?: ISODate;
  updatedAt?: ISODate;
}
