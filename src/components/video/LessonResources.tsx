"use client";

import { useState } from "react";
import { FileText, Download } from "lucide-react";
import type { LessonPdf } from "@/types/course";

// DEMO: map PDF theo vị trí → file mẫu trong /public/docs.
// Production: xin link xem/tải qua endpoint (presigned URL từ R2), không hardcode.
const SAMPLE_PDFS = ["/docs/ly-thuyet.pdf", "/docs/bai-tap.pdf", "/docs/dap-an.pdf"];

export default function LessonResources({ pdfFiles }: { pdfFiles: LessonPdf[] }) {
  // Bài đầu mở sẵn tài liệu đầu tiên; click nút khác để đổi, click lại nút đang mở để đóng
  const [active, setActive] = useState<number | null>(null);

  if (pdfFiles.length === 0) return null;

  return (
    <div className="mt-6">
      <h2 className="mb-3 text-sm font-semibold text-ink">Tài liệu bài giảng</h2>

      {/* Hàng nút ngang */}
      <div className="flex flex-wrap gap-3">
        {pdfFiles.map((pdf, i) => {
          const url = SAMPLE_PDFS[i % SAMPLE_PDFS.length];
          const isActive = active === i;
          return (
            <div
              key={i}
              className={`flex overflow-hidden rounded-xl border ${
                isActive ? "border-brand" : "border-slate-200"
              }`}
            >
              {/* Bấm vào tên = xem trước ngay bên dưới */}
              <button
                onClick={() => setActive(isActive ? null : i)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition ${
                  isActive ? "bg-brand text-white" : "bg-white text-ink hover:bg-slate-50"
                }`}
              >
                <FileText size={16} />
                {pdf.name}
              </button>
              {/* Nút tải về riêng */}
              <a
                href={url}
                download={pdf.name}
                aria-label={`Tải ${pdf.name}`}
                title="Tải về"
                className={`grid w-11 place-items-center border-l transition ${
                  isActive
                    ? "border-white/25 bg-brand text-white hover:bg-brand-dark"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Download size={16} />
              </a>
            </div>
          );
        })}
      </div>

      {/* Khung xem trước inline */}
      {active !== null && (
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <iframe
            src={SAMPLE_PDFS[active % SAMPLE_PDFS.length]}
            title={pdfFiles[active].name}
            className="h-[640px] w-full bg-slate-100"
          />
        </div>
      )}
    </div>
  );
}
