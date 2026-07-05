"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Video, FileText } from "lucide-react";
import { lessonFormSchema, type LessonFormData } from "@/schemas/course";
import { useCreateLesson, useUpdateLesson } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import type { Lesson, LessonPdfCategory } from "@/types/course";
import { Field, FormActions, inputCls } from "./AdminModal";
import FilePicker from "./FilePicker";

/**
 * Form bài giảng dùng cho CẢ tạo & sửa.
 * - Có `lesson` → chế độ sửa (điền sẵn dữ liệu, hiện file đang có).
 * - Không có `lesson` → tạo mới trong `topicId`.
 */
export default function LessonForm({
  topicId,
  lesson,
  onDone,
}: {
  topicId: string;
  lesson?: Lesson;
  onDone: () => void;
}) {
  const router = useRouter();
  const createLesson = useCreateLesson();
  const updateLesson = useUpdateLesson();

  const pdfName = (cat: LessonPdfCategory) =>
    lesson?.pdfFiles.find((p) => p.category === cat)?.name ?? "";
  const videoName = lesson?.videoKey?.replace(/^mock-upload\//, "") ?? "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    // 3 generic: input (trước coerce) / context / output (sau coerce) — vì durationMin dùng z.coerce
  } = useForm<z.input<typeof lessonFormSchema>, unknown, LessonFormData>({
    resolver: zodResolver(lessonFormSchema),
    defaultValues: {
      title: lesson?.title ?? "",
      durationMin: lesson ? Math.round(lesson.videoDuration / 60) : undefined,
      isFreePreview: lesson?.isFreePreview ?? false,
      videoFileName: videoName,
      lythuyetName: pdfName("lythuyet"),
      baitapName: pdfName("baitap"),
      chuabaiName: pdfName("chuabai"),
    },
  });

  const onSubmit = (data: LessonFormData) => {
    if (lesson) {
      updateLesson.mutate(
        { lessonId: lesson.id, data },
        {
          onSuccess: ({ lesson: l }) => {
            showToast.success(`Đã cập nhật "${l.title}"`);
            onDone();
            router.refresh();
          },
          onError: (err) => showToast.error(err.message),
        },
      );
    } else {
      createLesson.mutate(
        { topicId, data },
        {
          onSuccess: ({ lesson: l }) => {
            showToast.success(`Đã thêm bài giảng "${l.title}"`);
            onDone();
            router.refresh();
          },
          onError: (err) => showToast.error(err.message),
        },
      );
    }
  };

  const pending = lesson ? updateLesson.isPending : createLesson.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
      <Field label="Tên bài giảng" error={errors.title?.message}>
        <input
          {...register("title")}
          className={inputCls}
          placeholder="VD: Bài 1: Thành phần nguyên tử"
          autoFocus
        />
      </Field>

      <Field label="Thời lượng video" hint="(phút)" error={errors.durationMin?.message}>
        <input
          type="number"
          min={1}
          step={1}
          {...register("durationMin")}
          className={inputCls}
          placeholder="VD: 45"
        />
      </Field>

      <FilePicker
        label="Video bài giảng"
        hint="(demo — tuỳ chọn)"
        accept="video/*"
        icon={<Video size={16} />}
        initialName={videoName}
        onPick={(name) => setValue("videoFileName", name)}
      />

      {/* PDF 3 loại xếp ngang: lý thuyết & bài tập bắt buộc, chữa bài tuỳ chọn */}
      <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Tài liệu PDF
        </p>
        <p className="mb-2 mt-0.5 text-[11px] text-slate-400">
          <span className="text-red-500">*</span> bắt buộc · Chữa bài có thể bổ sung sau · demo chỉ
          lưu tên file
        </p>
        <div className="grid grid-cols-3 gap-2">
          <FilePicker
            label="Lý thuyết"
            required
            accept="application/pdf"
            icon={<FileText size={15} />}
            initialName={pdfName("lythuyet")}
            error={errors.lythuyetName?.message}
            onPick={(name) => setValue("lythuyetName", name)}
          />
          <FilePicker
            label="Bài tập"
            required
            accept="application/pdf"
            icon={<FileText size={15} />}
            initialName={pdfName("baitap")}
            error={errors.baitapName?.message}
            onPick={(name) => setValue("baitapName", name)}
          />
          <FilePicker
            label="Chữa bài"
            accept="application/pdf"
            icon={<FileText size={15} />}
            initialName={pdfName("chuabai")}
            onPick={(name) => setValue("chuabaiName", name)}
          />
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-slate-700">
        <input
          type="checkbox"
          {...register("isFreePreview")}
          className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
        />
        Cho học thử miễn phí (không cần mua khoá)
      </label>

      <FormActions
        pending={pending}
        onCancel={onDone}
        submitLabel={lesson ? "Lưu thay đổi" : "Thêm bài giảng"}
      />
    </form>
  );
}
