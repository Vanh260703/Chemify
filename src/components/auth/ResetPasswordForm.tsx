"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { resetPasswordSchema, type ResetPasswordFormData } from "@/schemas/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import AuthSuccess from "@/components/ui/AuthSuccess";
import { useResetPassword } from "@/hooks/useAuth";

export default function ResetPasswordForm() {
  const router = useRouter();
  const reset = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({ resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = (data: ResetPasswordFormData) => reset.mutate(data);

  if (reset.isSuccess) {
    return (
      <AuthSuccess
        title="Đặt lại mật khẩu thành công"
        description="Bạn có thể đăng nhập bằng mật khẩu mới ngay bây giờ."
      >
        <Button type="button" onClick={() => router.push("/auth/login")}>
          Đăng nhập
        </Button>
      </AuthSuccess>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Mật khẩu mới"
        type="password"
        placeholder="Tối thiểu 6 ký tự"
        autoComplete="new-password"
        icon={<Lock size={18} />}
        error={errors.password?.message}
        {...register("password")}
      />
      <Input
        label="Nhập lại mật khẩu mới"
        type="password"
        placeholder="••••••••"
        autoComplete="new-password"
        icon={<Lock size={18} />}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Button loading={reset.isPending}>Đặt lại mật khẩu</Button>
    </form>
  );
}
