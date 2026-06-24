import type { ReactNode } from "react";
import { Check } from "lucide-react";

export default function AuthSuccess({
  title,
  description,
  children,
}: {
  title: string;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand/10 text-brand">
        <Check size={30} strokeWidth={2.4} />
      </div>
      <h2 className="mt-6 text-2xl font-bold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">{description}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
