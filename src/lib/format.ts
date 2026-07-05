/** Đổi số tiền VNĐ → chuỗi có dấu phẩy: 2500000→"2.500.000đ" */
export function formatPrice(amount: number): string {
  return amount.toLocaleString("vi-VN") + "đ";
}

/** Rút gọn tiền lớn cho dashboard: 2500000→"2,5tr", 15000000→"15tr" */
export function formatPriceShort(amount: number): string {
  if (amount >= 1_000_000) {
    const m = amount / 1_000_000;
    return (Number.isInteger(m) ? m.toString() : m.toFixed(1).replace(".", ",")) + "tr";
  }
  if (amount >= 1_000) return Math.round(amount / 1_000) + "k";
  return amount.toString();
}

/** ISO date → "12/04/2026" */
export function formatDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Đổi giây → chuỗi thời lượng tiếng Việt: 3600→"1 giờ", 4500→"1 giờ 15 phút", 2700→"45 phút" */
export function formatDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.round((totalSec % 3600) / 60);
  if (h && m) return `${h} giờ ${m} phút`;
  if (h) return `${h} giờ`;
  return `${m} phút`;
}
