"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { User, Lock } from "lucide-react";
import { loginSchema, type LoginFormData } from "@/schemas/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { GoogleIcon } from "@/components/ui/GoogleIcon";
import { useLogin } from "@/hooks/useAuth";

export default function LoginForm() {
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (data: LoginFormData) => login.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Học sinh/admin: email · Trợ giảng: username hệ thống cấp (vd gv001) */}
      <Input
        label="Email hoặc tên đăng nhập"
        type="text"
        placeholder="ban@email.com hoặc gv001"
        autoComplete="username"
        icon={<User size={18} />}
        error={errors.identifier?.message}
        {...register("identifier")}
      />
      <Input
        label="Mật khẩu"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        icon={<Lock size={18} />}
        error={errors.password?.message}
        labelRight={
          <Link
            href="/auth/forgot-password"
            className="text-xs font-medium text-brand hover:underline"
          >
            Quên mật khẩu?
          </Link>
        }
        {...register("password")}
      />
      <Button loading={login.isPending}>Đăng nhập</Button>

      <div className="flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="font-mono uppercase tracking-wider">hoặc</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <Button variant="outline" type="button">
        <GoogleIcon />
        Đăng nhập với Google
      </Button>

      <p className="text-center text-sm text-slate-500">
        Chưa có tài khoản?{" "}
        <Link href="/auth/register" className="font-semibold text-brand hover:underline">
          Đăng ký ngay
        </Link>
      </p>
    </form>
  );
}
