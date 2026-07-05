"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { subCourseFormSchema, type SubCourseFormData } from "@/schemas/course";
import { useCreateSubCourse } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import { Field, FormActions, inputCls } from "./AdminModal";

/** Form thêm khoá nhỏ vào 1 khoá năm */
export default function SubCourseForm({
  courseId,
  onDone,
}: {
  courseId: string;
  onDone: () => void;
}) {
  const router = useRouter();
  const createSubCourse = useCreateSubCourse();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SubCourseFormData>({ resolver: zodResolver(subCourseFormSchema) });

  const onSubmit = (data: SubCourseFormData) =>
    createSubCourse.mutate(
      { courseId, data },
      {
        onSuccess: ({ subCourse }) => {
          showToast.success(`Đã thêm khoá nhỏ "${subCourse.title}"`);
          onDone();
          router.refresh();
        },
        onError: (err) => showToast.error(err.message),
      },
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
      <Field label="Tên khoá nhỏ" error={errors.title?.message}>
        <input {...register("title")} className={inputCls} placeholder="VD: Vận dụng cao 9+" autoFocus />
      </Field>
      <FormActions pending={createSubCourse.isPending} onCancel={onDone} submitLabel="Thêm khoá nhỏ" />
    </form>
  );
}
