/**
 * Logo dạng ô bảng tuần hoàn: số nguyên tử nhỏ + ký hiệu "Hh" (Hoá học).
 * `collapsed`: chỉ dùng khi đặt trong sidebar có thể thu gọn — ẩn phần chữ,
 * chỉ giữ lại ô mark, có hiệu ứng mờ dần mượt mà.
 */
export default function Logo({
  tone = "dark",
  collapsed = false,
}: {
  tone?: "dark" | "light";
  collapsed?: boolean;
}) {
  const title = tone === "dark" ? "text-white" : "text-ink";
  const sub = tone === "dark" ? "text-mint" : "text-brand";
  return (
    <div className="flex items-center">
      <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30 ring-1 ring-inset ring-white/25">
        <span className="absolute left-1.5 top-1 font-mono text-[9px] leading-none text-mint">
          20
        </span>
        <span className="text-lg font-bold tracking-tight">Hh</span>
      </div>
      <div
        className={`overflow-hidden whitespace-nowrap leading-tight transition-all duration-300 ease-in-out ${
          collapsed ? "ml-0 max-w-0 opacity-0" : "ml-3 max-w-45 opacity-100"
        }`}
      >
        <p className={`text-sm font-bold ${title}`}>Hoá Học Online</p>
        <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${sub}`}>
          Học · Phản ứng · Bứt phá
        </p>
      </div>
    </div>
  );
}
