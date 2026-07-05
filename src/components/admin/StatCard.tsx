import type { LucideIcon } from "lucide-react";

const ACCENTS = {
  brand: "bg-brand/10 text-brand",
  amber: "bg-amber-100 text-amber-600",
  sky: "bg-sky-100 text-sky-600",
  violet: "bg-violet-100 text-violet-600",
} as const;

export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent = "brand",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  accent?: keyof typeof ACCENTS;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <span className={`grid h-9 w-9 place-items-center rounded-lg ${ACCENTS[accent]}`}>
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
