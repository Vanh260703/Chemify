"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/schemas/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import AuthSuccess from "@/components/ui/AuthSuccess";
import { useForgotPassword } from "@/hooks/useAuth";

export default function ForgotPasswordForm() {
  const forgot = useForgotPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = (data: ForgotPasswordFormData) => forgot.mutate(data);

  if (forgot.isSuccess) {
    const sentTo = forgot.variables.email;
    return (
      <AuthSuccess
        title="Kiểm tra email của bạn"
        description={
          <>
            Nếu <span className="font-medium text-ink">{sentTo}</span> có tài khoản, chúng tôi đã gửi
            một liên kết đặt lại mật khẩu. Liên kết có hiệu lực trong 15 phút.
          </>
        }
      >
        <Link href="/auth/login">
          <Button variant="outline" type="button">
            <ArrowLeft size={18} />
            Quay lại đăng nhập
          </Button>
        </Link>
      </AuthSuccess>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Email"
        type="email"
        placeholder="ban@email.com"
        autoComplete="email"
        icon={<Mail size={18} />}
        error={errors.email?.message}
        {...register("email")}
      />
      <Button loading={forgot.isPending}>Gửi liên kết đặt lại</Button>

      <Link
        href="/auth/login"
        className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-brand"
      >
        <ArrowLeft size={16} />
        Quay lại đăng nhập
      </Link>
    </form>
  );
}
