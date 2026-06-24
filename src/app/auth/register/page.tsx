import AuthCard from "@/components/ui/AuthCard";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthCard title="Tạo tài khoản" subtitle="Bắt đầu học thử miễn phí chỉ trong một phút.">
      <RegisterForm />
    </AuthCard>
  );
}
