import AuthCard from "@/components/ui/AuthCard";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard title="Đăng nhập" subtitle="Tiếp tục hành trình chinh phục Hoá học của bạn.">
      <LoginForm />
    </AuthCard>
  );
}
