"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Topic } from "@/types/course";
import LessonRow from "@/components/course/LessonRow";
import { formatDuration } from "@/lib/format";

export default function TopicAccordion({
  topic,
  index,
  courseId,
  progressMap,
  defaultOpen = false,
}: {
  topic: Topic;
  index: number;
  courseId: string;
  progressMap?: Record<string, { viewCount: number; isCompleted: boolean }>;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const totalSec = topic.lessons.reduce((n, l) => n + l.videoDuration, 0);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-slate-50"
      >
        <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-brand/10 font-mono text-sm font-semibold text-brand">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-ink">{topic.title}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {topic.lessons.length} bài · {formatDuration(totalSec)}
          </p>
        </div>
        <ChevronDown
          size={20}
          className={`flex-none text-slate-400 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Trượt xuống: dùng grid-rows 0fr→1fr để animate chiều cao auto */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 border-t border-slate-100 p-2">
            {topic.lessons.map((lesson) => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                courseId={courseId}
                viewsRemaining={
                  progressMap
                    ? lesson.maxViews - (progressMap[lesson.id]?.viewCount ?? 0)
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
