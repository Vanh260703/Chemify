import { z } from "zod";

// Tạo khoá nhỏ (SubCourse) trong 1 khoá năm
export const subCourseFormSchema = z.object({
  title: z.string().min(2, "Tên khoá nhỏ tối thiểu 2 ký tự"),
});
export type SubCourseFormData = z.infer<typeof subCourseFormSchema>;

// Tạo chương (Topic) trong 1 khoá nhỏ
export const topicFormSchema = z.object({
  title: z.string().min(2, "Tên chương tối thiểu 2 ký tự"),
});
export type TopicFormData = z.infer<typeof topicFormSchema>;

// Tạo bài giảng (Lesson) trong 1 chương.
// durationMin: nhập theo phút → route đổi ra giây (videoDuration).
// pdfNames: tên file PDF phân tách bằng dấu phẩy (upload thật chưa có).
export const lessonFormSchema = z.object({
  title: z.string().min(2, "Tên bài giảng tối thiểu 2 ký tự"),
  durationMin: z.coerce
    .number({ message: "Nhập thời lượng (phút)" })
    .positive("Thời lượng phải lớn hơn 0"),
  isFreePreview: z.boolean().optional().default(false),
  // Demo: chỉ lưu TÊN file (chưa upload/stream thật) → route đổi thành videoKey / pdfFiles
  videoFileName: z.string().optional(),
  // PDF 3 loại: lý thuyết & bài tập bắt buộc, chữa bài tuỳ chọn (có thể bổ sung sau)
  lythuyetName: z.string().min(1, "Bắt buộc"),
  baitapName: z.string().min(1, "Bắt buộc"),
  chuabaiName: z.string().optional(),
});
export type LessonFormData = z.infer<typeof lessonFormSchema>;
