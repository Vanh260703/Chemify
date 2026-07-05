"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { topicFormSchema, type TopicFormData } from "@/schemas/course";
import { useCreateTopic } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import { Field, FormActions, inputCls } from "./AdminModal";

/** Form thêm chương vào 1 khoá nhỏ */
export default function TopicForm({
  subCourseId,
  onDone,
}: {
  subCourseId: string;
  onDone: () => void;
}) {
  const router = useRouter();
  const createTopic = useCreateTopic();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TopicFormData>({ resolver: zodResolver(topicFormSchema) });

  const onSubmit = (data: TopicFormData) =>
    createTopic.mutate(
      { subCourseId, data },
      {
        onSuccess: ({ topic }) => {
          showToast.success(`Đã thêm chương "${topic.title}"`);
          onDone();
          router.refresh();
        },
        onError: (err) => showToast.error(err.message),
      },
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
      <Field label="Tên chương" error={errors.title?.message}>
        <input
          {...register("title")}
          className={inputCls}
          placeholder="VD: Chương 1: Cấu tạo nguyên tử"
          autoFocus
        />
      </Field>
      <FormActions pending={createTopic.isPending} onCancel={onDone} submitLabel="Thêm chương" />
    </form>
  );
}
