"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Image as ImageIcon } from "lucide-react";
import { courseFormSchema, type CourseFormData } from "@/schemas/course";
import { useCreateCourse, useUpdateCourse } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import type { YearlyCourseDetail } from "@/types/course";
import { Field, FormActions, inputCls } from "./AdminModal";
import FilePicker from "./FilePicker";

/**
 * Form tạo & sửa khoá năm.
 * - Không có `course` → tạo mới (luôn NHÁP, không có ô Xuất bản).
 * - Có `course` → sửa metadata + giá + bật/tắt Xuất bản.
 */
export default function CourseForm({
  course,
  onDone,
}: {
  course?: YearlyCourseDetail;
  onDone: () => void;
}) {
  const router = useRouter();
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const thumbName = course?.thumbnail?.replace(/^mock-upload\//, "") ?? "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    // 3 generic vì year/price dùng z.coerce (input trước coerce ≠ output)
  } = useForm<z.input<typeof courseFormSchema>, unknown, CourseFormData>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      title: course?.title ?? "",
      targetYear: course?.targetYear ?? "",
      year: course?.year ?? new Date().getFullYear(),
      price: course?.price,
      description: course?.description ?? "",
      isFeatured: course?.isFeatured ?? false,
      isPublished: course?.isPublished ?? false,
      thumbnailName: thumbName,
    },
  });

  const onSubmit = (data: CourseFormData) => {
    if (course) {
      updateCourse.mutate(
        { courseId: course.id, data },
        {
          onSuccess: ({ course: c }) => {
            showToast.success(`Đã cập nhật "${c.title}"`);
            onDone();
            router.refresh();
          },
          onError: (err) => showToast.error(err.message),
        },
      );
    } else {
      createCourse.mutate(data, {
        onSuccess: ({ course: c }) => {
          showToast.success(`Đã tạo khoá "${c.title}"`, "Khoá đang ở trạng thái nháp — thêm nội dung rồi xuất bản.");
          onDone();
          router.refresh();
        },
        onError: (err) => showToast.error(err.message),
      });
    }
  };

  const pending = course ? updateCourse.isPending : createCourse.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
      <Field label="Tên khoá học" error={errors.title?.message}>
        <input
          {...register("title")}
          className={inputCls}
          placeholder="VD: LIVEVIP 2K11 — Nền tảng 2028"
          autoFocus
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Đối tượng" hint="(vd 2k11)" error={errors.targetYear?.message}>
          <input {...register("targetYear")} className={inputCls} placeholder="2k11" />
        </Field>
        <Field label="Năm học" error={errors.year?.message}>
          <input type="number" {...register("year")} className={inputCls} placeholder="2028" />
        </Field>
      </div>

      <Field label="Giá (VNĐ)" error={errors.price?.message}>
        <input
          type="number"
          min={0}
          step={1000}
          {...register("price")}
          className={inputCls}
          placeholder="2500000"
        />
      </Field>

      <Field label="Mô tả" error={errors.description?.message}>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-ink outline-none focus:border-brand"
          placeholder="Giới thiệu ngắn về khoá học…"
        />
      </Field>

      <FilePicker
        label="Ảnh bìa"
        hint="(demo — tuỳ chọn)"
        accept="image/*"
        icon={<ImageIcon size={16} />}
        initialName={thumbName}
        onPick={(name) => setValue("thumbnailName", name)}
      />

      <label className="flex items-center gap-2.5 text-sm text-slate-700">
        <input
          type="checkbox"
          {...register("isFeatured")}
          className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
        />
        Khoá nổi bật (ưu tiên trang chủ)
      </label>

      {/* Xuất bản chỉ hiện khi SỬA — tạo mới luôn là nháp */}
      {course && (
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            {...register("isPublished")}
            className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
          />
          Xuất bản (hiển thị cho học sinh)
        </label>
      )}

      <FormActions
        pending={pending}
        onCancel={onDone}
        submitLabel={course ? "Lưu thay đổi" : "Tạo khoá (nháp)"}
      />
    </form>
  );
}
