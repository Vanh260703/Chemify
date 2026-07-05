import type { LessonFormData } from "@/schemas/course";
import type { LessonPdf } from "@/types/course";

/**
 * Đổi dữ liệu form bài giảng → payload lưu vào mock-db (dùng chung cho tạo & sửa).
 * - durationMin (phút) → videoDuration (giây)
 * - 3 tên PDF → pdfFiles kèm category (chữa bài chỉ thêm khi có)
 * - videoFileName → videoKey placeholder (demo, chưa upload thật)
 */
export function lessonPayloadFromForm(data: LessonFormData) {
  const { title, durationMin, isFreePreview, videoFileName, lythuyetName, baitapName, chuabaiName } =
    data;

  const pdfFiles: LessonPdf[] = [
    { category: "lythuyet", name: lythuyetName },
    { category: "baitap", name: baitapName },
    ...(chuabaiName ? [{ category: "chuabai" as const, name: chuabaiName }] : []),
  ];

  return {
    title,
    videoDuration: Math.round(durationMin * 60),
    isFreePreview,
    pdfFiles,
    videoKey: videoFileName ? `mock-upload/${videoFileName}` : undefined,
  };
}
