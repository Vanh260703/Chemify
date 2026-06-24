/** Logo dạng ô bảng tuần hoàn: số nguyên tử nhỏ + ký hiệu "Hh" (Hoá học) */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const title = tone === "dark" ? "text-white" : "text-ink";
  const sub = tone === "dark" ? "text-mint" : "text-brand";
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30 ring-1 ring-inset ring-white/25">
        <span className="absolute left-1.5 top-1 font-mono text-[9px] leading-none text-mint">
          20
        </span>
        <span className="text-lg font-bold tracking-tight">Hh</span>
      </div>
      <div className="leading-tight">
        <p className={`text-sm font-bold ${title}`}>Hoá Học Online</p>
        <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${sub}`}>
          Học · Phản ứng · Bứt phá
        </p>
      </div>
    </div>
  );
}
