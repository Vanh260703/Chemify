"use client";

import { useState, type ChangeEvent, type ReactNode } from "react";
import { Upload, X } from "lucide-react";

/**
 * Uploader GIẢ LẬP (demo), gọn cho xếp ngang: chọn file → chỉ lấy TÊN file
 * (không upload thật), gọi onPick(name). Dùng chung cho video + các PDF.
 * initialName: tên file đang có (khi sửa bài) — bấm vào tên để đổi, dấu X để xoá.
 */
export default function FilePicker({
  label,
  hint,
  required,
  accept,
  icon,
  error,
  initialName = "",
  onPick,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  accept: string;
  icon: ReactNode;
  error?: string;
  initialName?: string;
  onPick: (name: string) => void;
}) {
  const [name, setName] = useState(initialName);
  const [sizeMB, setSizeMB] = useState<string | null>(null); // chỉ có khi vừa chọn file mới

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return; // huỷ hộp thoại → giữ nguyên file cũ
    setName(f.name);
    setSizeMB((f.size / 1024 / 1024).toFixed(1));
    onPick(f.name);
  };
  const clear = () => {
    setName("");
    setSizeMB(null);
    onPick("");
  };

  return (
    <div className="min-w-0">
      <label className="mb-1 block truncate text-xs font-medium text-slate-600">
        {label}
        {required && <span className="text-red-500"> *</span>}
        {hint && <span className="font-normal text-slate-400"> {hint}</span>}
      </label>

      {name ? (
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-2">
          <span className="flex-none text-brand">{icon}</span>
          <label className="min-w-0 flex-1 cursor-pointer" title="Bấm để đổi file">
            <span className="block truncate text-xs font-medium text-ink">{name}</span>
            {sizeMB && <span className="text-[10px] text-slate-400">{sizeMB} MB</span>}
            <input type="file" accept={accept} className="hidden" onChange={onChange} />
          </label>
          <button
            type="button"
            onClick={clear}
            aria-label="Xoá file"
            className="flex-none rounded p-0.5 text-slate-400 transition hover:bg-slate-100"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label
          className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed py-3.5 text-center transition hover:border-brand hover:bg-brand/5 ${
            error ? "border-red-400" : "border-slate-300"
          }`}
        >
          <Upload size={16} className="text-slate-400" />
          <span className="text-xs font-medium text-slate-500">Chọn file</span>
          <input type="file" accept={accept} className="hidden" onChange={onChange} />
        </label>
      )}

      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}
