import Logo from "@/components/ui/Logo";
import AuthStatus from "@/components/AuthStatus";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
      <Logo tone="light" />
      <div>
        <h1 className="text-3xl font-bold text-ink">Trang chủ đang được xây dựng</h1>
        <p className="mt-2 text-slate-500">Phần giao diện khoá học sẽ sớm xuất hiện ở đây.</p>
      </div>
      <AuthStatus />
    </div>
  );
}
