"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User as UserIcon, Phone, Link2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { updateProfileSchema, type UpdateProfileFormData } from "@/schemas/profile";
import { useUpdateProfile } from "@/hooks/useProfile";
import type { User } from "@/types/user";

/** Form sửa hồ sơ (inline trên trang hồ sơ). onDone: thoát chế độ sửa (Huỷ hoặc lưu xong). */
export default function ProfileForm({ user, onDone }: { user: User; onDone: () => void }) {
  const updateMutation = useUpdateProfile(onDone);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      fullName: user.fullName,
      phone: user.phone ?? "",
      facebook: user.facebook ?? "",
    },
  });

  const onSubmit = (data: UpdateProfileFormData) => updateMutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 px-6 py-5" noValidate>
      <Input
        label="Họ và tên"
        placeholder="Nguyễn Văn A"
        autoComplete="name"
        icon={<UserIcon size={18} />}
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <Input
        label="Số điện thoại"
        type="tel"
        placeholder="0901234567"
        autoComplete="tel"
        icon={<Phone size={18} />}
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Input
        label="Link Facebook"
        placeholder="https://facebook.com/tencuaban"
        icon={<Link2 size={18} />}
        error={errors.facebook?.message}
        {...register("facebook")}
      />

      {/* Email khoá cứng — không cho đổi tại đây */}
      <Input label="Email (không thể đổi)" value={user.email} disabled readOnly />

      <div className="flex gap-3 pt-1">
        <Button type="button" variant="outline" onClick={onDone}>
          Huỷ
        </Button>
        <Button loading={updateMutation.isPending}>Lưu thay đổi</Button>
      </div>
    </form>
  );
}
