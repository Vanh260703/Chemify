import type { ReactNode } from "react";
import { Check } from "lucide-react";
import Logo from "@/components/ui/Logo";
import MoleculeField from "@/components/MoleculeField";

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-mint/15 text-mint">
        <Check size={12} strokeWidth={3} />
      </span>
      {children}
    </li>
  );
}

type AuthCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="min-h-screen w-full bg-ground lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Panel thương hiệu (ẩn trên mobile) */}
      <aside
        className="relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex"
        style={{
          backgroundImage:
            "linear-gradient(150deg, var(--color-brand-darker), var(--color-brand-dark) 55%, var(--color-brand))",
        }}
      >
        <MoleculeField className="absolute inset-0 h-full w-full" />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(102,230,194,0.22), transparent 70%)" }}
        />

        <div className="relative z-10">
          <Logo tone="dark" />
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight">
            Học Hoá như một phản ứng — đúng thứ tự, chắc từng bước.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-white/70">
            Khoá học video theo chuyên đề, học thử miễn phí, theo dõi tiến độ tới từng bài giảng.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/85">
            <Bullet>Bài giảng video theo từng chuyên đề</Bullet>
            <Bullet>Học thử miễn phí trước khi mua</Bullet>
            <Bullet>Theo dõi tiến độ học chi tiết</Bullet>
          </ul>
        </div>

        <div className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
          © {new Date().getFullYear()} Hoá Học Online
        </div>
      </aside>

      {/* Panel form */}
      <main className="flex min-h-screen flex-col bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 lg:hidden">
          <Logo tone="light" />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[420px]">
            <header className="mb-8">
              <h2 className="text-2xl font-bold text-ink">{title}</h2>
              {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
            </header>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
