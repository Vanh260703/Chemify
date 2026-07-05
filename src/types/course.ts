import type { ID, ISODate } from "./common";
import type { LessonProgress } from "./progress";

/** Loại tài liệu PDF của bài giảng: lý thuyết & bài tập bắt buộc, chữa bài tuỳ chọn */
export type LessonPdfCategory = "lythuyet" | "baitap" | "chuabai";

/** File PDF đính kèm bài giảng (tối đa 3: lý thuyết / bài tập / chữa bài) */
export interface LessonPdf {
  name: string;
  category?: LessonPdfCategory;
  // key trên R2 do BE quản lý; FE tải qua endpoint riêng nên thường không cần
  key?: string;
}

/** Bài giảng — đơn vị nhỏ nhất, mỗi bài 1 video */
export interface Lesson {
  id: ID;
  title: string;
  order: number;
  videoDuration: number; // giây
  maxViews: number;
  isFreePreview: boolean;
  pdfFiles: LessonPdf[];
  // videoKey: R2 object key — BE-internal, FE lấy link xem qua watch-session
  videoKey?: string;
  /** Tiến độ của user hiện tại (BE trả kèm khi đã đăng nhập + đã mua) */
  progress?: LessonProgress;
}

/** Chuyên đề (chương) — gom nhiều bài giảng */
export interface Topic {
  id: ID;
  title: string;
  order: number;
  lessons: Lesson[];
}

/** Khoá nhỏ (vd "Học kỳ 1") — gom nhiều chuyên đề */
export interface SubCourse {
  id: ID;
  title: string;
  order: number;
  topics: Topic[];
}

/** Khoá học năm — mỗi năm 1 khoá lớn */
export interface YearlyCourse {
  id: ID;
  title: string;
  year: number;
  targetYear: string; // vd "2k9"
  price: number; // VNĐ
  description: string;
  thumbnail?: string;
  isPublished: boolean;
  isFeatured: boolean;
  createdBy: ID;
  createdAt?: ISODate;
  updatedAt?: ISODate;
}

/** Chi tiết khoá học = khoá + toàn bộ cây con (trang chi tiết) */
export interface YearlyCourseDetail extends YearlyCourse {
  subCourses: SubCourse[];
  /** User hiện tại đã mua khoá này chưa */
  isEnrolled?: boolean;
}

/** Bản rút gọn để hiển thị thẻ khoá học ở danh sách/trang chủ */
export interface CourseSummary {
  id: ID;
  title: string;
  year: number;
  targetYear: string;
  price: number;
  thumbnail?: string;
  isFeatured: boolean;
  lessonCount: number;
  totalDuration: number; // tổng giây
}
