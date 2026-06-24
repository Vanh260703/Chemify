"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Mail, Lock, User, Phone } from "lucide-react";
import { registerSchema, type RegisterFormData } from "@/schemas/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { GoogleIcon } from "@/components/ui/GoogleIcon";
import { useRegister } from "@/hooks/useAuth";

export default function RegisterForm() {
  const registerMutation = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) });

  const onSubmit = (data: RegisterFormData) => registerMutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Họ và tên"
        placeholder="Nguyễn Văn A"
        autoComplete="name"
        icon={<User size={18} />}
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <Input
        label="Email"
        type="email"
        placeholder="ban@email.com"
        autoComplete="email"
        icon={<Mail size={18} />}
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Số điện thoại (tuỳ chọn)"
        type="tel"
        placeholder="0901234567"
        autoComplete="tel"
        icon={<Phone size={18} />}
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Input
        label="Mật khẩu"
        type="password"
        placeholder="Tối thiểu 6 ký tự"
        autoComplete="new-password"
        icon={<Lock size={18} />}
        error={errors.password?.message}
        {...register("password")}
      />
      <Input
        label="Nhập lại mật khẩu"
        type="password"
        placeholder="••••••••"
        autoComplete="new-password"
        icon={<Lock size={18} />}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <Button loading={registerMutation.isPending} className="mt-6!">
        Đăng ký
      </Button>

      <div className="flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="font-mono uppercase tracking-wider">hoặc</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <Button variant="outline" type="button">
        <GoogleIcon />
        Đăng ký với Google
      </Button>

      <p className="text-center text-sm text-slate-500">
        Đã có tài khoản?{" "}
        <Link href="/auth/login" className="font-semibold text-brand hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
