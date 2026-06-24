import AuthCard from "@/components/ui/AuthCard";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Quên mật khẩu?"
      subtitle="Nhập email đăng ký, chúng tôi sẽ gửi liên kết đặt lại mật khẩu."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
