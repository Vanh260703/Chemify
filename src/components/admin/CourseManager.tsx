"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  BookOpen,
  Layers,
  CheckCircle2,
  EyeOff,
  Eye,
  Plus,
  ChevronRight,
  PlayCircle,
  Sparkles,
  Pencil,
  Loader2,
} from "lucide-react";
import type { YearlyCourseDetail, Lesson } from "@/types/course";
import { formatPrice, formatDuration } from "@/lib/format";
import { useAuthStore } from "@/stores/userStore";
import { useUpdateCourse } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import AdminModal from "./course/AdminModal";
import CourseForm from "./course/CourseForm";
import SubCourseForm from "./course/SubCourseForm";
import TopicForm from "./course/TopicForm";
import LessonForm from "./course/LessonForm";

type ModalState =
  | { type: "course" }
  | { type: "course-edit"; course: YearlyCourseDetail }
  | { type: "subcourse"; parentId: string; parentLabel: string }
  | { type: "topic"; parentId: string; parentLabel: string }
  | { type: "lesson"; parentId: string; parentLabel: string }
  | { type: "lesson-edit"; parentId: string; parentLabel: string; lesson: Lesson }
  | null;

const MODAL_TITLE: Record<NonNullable<ModalState>["type"], string> = {
  course: "Tạo khoá học",
  "course-edit": "Sửa khoá học",
  subcourse: "Thêm khoá nhỏ",
  topic: "Thêm chương",
  lesson: "Thêm bài giảng",
  "lesson-edit": "Sửa bài giảng",
};

function courseTotals(course: YearlyCourseDetail) {
  const topics = course.subCourses.reduce((n, sc) => n + sc.topics.length, 0);
  const lessons = course.subCourses.reduce(
    (n, sc) => n + sc.topics.reduce((m, t) => m + t.lessons.length, 0),
    0,
  );
  return { topics, lessons };
}

/** Nút thêm nhỏ (viền brand) dùng cho từng tầng */
function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex flex-none items-center gap-1 rounded-lg border border-brand/30 bg-brand/5 px-2.5 py-1 text-xs font-semibold text-brand transition hover:bg-brand/10"
    >
      <Plus size={13} /> {label}
    </button>
  );
}

export default function CourseManager({ courses }: { courses: YearlyCourseDetail[] }) {
  const [modal, setModal] = useState<ModalState>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const router = useRouter();
  const updateCourse = useUpdateCourse();
  // Trợ giảng chỉ sửa nội dung (chương/bài/tài liệu), KHÔNG tạo khoá nhỏ (cấu trúc)
  const isTeacher = useAuthStore((s) => s.user?.role) === "teacher";

  // Bấm 1 phát để xuất bản / ẩn khoá (gửi lại full metadata, chỉ lật isPublished)
  const togglePublish = (course: YearlyCourseDetail) => {
    setPublishingId(course.id);
    updateCourse.mutate(
      {
        courseId: course.id,
        data: {
          title: course.title,
          targetYear: course.targetYear,
          year: course.year,
          price: course.price,
          description: course.description,
          isFeatured: course.isFeatured,
          isPublished: !course.isPublished,
          thumbnailName: course.thumbnail?.replace(/^mock-upload\//, "") ?? "",
        },
      },
      {
        onSuccess: ({ course: c }) => {
          showToast.success(c.isPublished ? `Đã xuất bản "${c.title}"` : `Đã ẩn "${c.title}"`);
          router.refresh();
        },
        onError: (err) => showToast.error(err.message),
        onSettled: () => setPublishingId(null),
      },
    );
  };

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Khoá học</h1>
          <p className="mt-1 text-sm text-slate-500">
            {isTeacher
              ? "Thêm/sửa chương, bài giảng và tài liệu trong từng khoá. Bấm vào khoá nhỏ để mở rộng."
              : "Quản lý cấu trúc khoá năm → khoá nhỏ → chương → bài giảng. Bấm vào khoá nhỏ để mở rộng."}
          </p>
        </div>
        {!isTeacher && (
          <button
            onClick={() => setModal({ type: "course" })}
            className="inline-flex h-10 flex-none items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <Plus size={16} /> Tạo khoá học
          </button>
        )}
      </div>

      <div className="space-y-5">
        {courses.map((course) => {
          const { topics, lessons } = courseTotals(course);
          return (
            <div
              key={course.id}
              className={`overflow-hidden rounded-2xl border bg-white ${
                course.isPublished ? "border-slate-200" : "border-amber-300 ring-1 ring-amber-100"
              }`}
            >
              {/* Header khoá năm — khoá NHÁP nền hổ phách để phân biệt */}
              <div
                className={`flex flex-wrap items-center justify-between gap-3 border-b p-5 ${
                  course.isPublished ? "border-slate-100" : "border-amber-100 bg-amber-50/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl ${
                      course.isPublished ? "bg-brand/10 text-brand" : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-bold text-ink">{course.title}</h2>
                      {course.isPublished ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-semibold text-brand">
                          <CheckCircle2 size={11} /> Đang bán
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                          <EyeOff size={11} /> Nháp — chưa xuất bản
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-slate-400">
                      {course.subCourses.length} khoá nhỏ · {topics} chương · {lessons} bài giảng
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold text-brand">{formatPrice(course.price)}</p>
                  {!isTeacher && (
                    <>
                      {course.isPublished ? (
                        <button
                          type="button"
                          onClick={() => togglePublish(course)}
                          disabled={publishingId === course.id}
                          title="Ẩn khoá khỏi trang học sinh"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-50 disabled:opacity-60"
                        >
                          {publishingId === course.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <EyeOff size={13} />
                          )}
                          Ẩn
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => togglePublish(course)}
                          disabled={publishingId === course.id}
                          title="Xuất bản khoá cho học sinh"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                        >
                          {publishingId === course.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Eye size={13} />
                          )}
                          Xuất bản
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setModal({ type: "course-edit", course })}
                        aria-label="Sửa khoá học"
                        title="Sửa khoá (giá / mô tả / xuất bản)"
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-brand"
                      >
                        <Pencil size={15} />
                      </button>
                      <AddButton
                        label="Khoá nhỏ"
                        onClick={() =>
                          setModal({
                            type: "subcourse",
                            parentId: course.id,
                            parentLabel: course.title,
                          })
                        }
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Danh sách khoá nhỏ */}
              <div className="space-y-3 p-5">
                {course.subCourses.length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
                    Chưa có khoá nhỏ nào.{!isTeacher && " Bấm “+ Khoá nhỏ” để thêm."}
                  </p>
                )}

                {course.subCourses.map((sc) => {
                  const scLessons = sc.topics.reduce((m, t) => m + t.lessons.length, 0);
                  const isOpen = expanded.has(sc.id);
                  return (
                    <div key={sc.id} className="rounded-xl border border-slate-200">
                      {/* Hàng khoá nhỏ */}
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <button
                          onClick={() => toggle(sc.id)}
                          className="flex min-w-0 flex-1 items-center gap-2 text-left"
                        >
                          <ChevronRight
                            size={16}
                            className={`flex-none text-slate-400 transition ${isOpen ? "rotate-90" : ""}`}
                          />
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-ink">{sc.title}</span>
                            <span className="mt-0.5 flex items-center gap-3 text-xs text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Layers size={12} /> {sc.topics.length} chương
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <BookOpen size={12} /> {scLessons} bài
                              </span>
                            </span>
                          </span>
                        </button>
                        <AddButton
                          label="Chương"
                          onClick={() =>
                            setModal({ type: "topic", parentId: sc.id, parentLabel: sc.title })
                          }
                        />
                      </div>

                      {/* Chương + bài giảng (khi mở) */}
                      {isOpen && (
                        <div className="space-y-3 border-t border-slate-100 bg-slate-50/50 p-4">
                          {sc.topics.length === 0 && (
                            <p className="text-center text-sm text-slate-400">
                              Chưa có chương nào.
                            </p>
                          )}

                          {sc.topics.map((topic) => (
                            <div key={topic.id} className="rounded-lg border border-slate-200 bg-white">
                              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                                <p className="min-w-0 truncate text-sm font-semibold text-ink">
                                  <Layers size={13} className="mr-1.5 inline text-brand" />
                                  {topic.title}
                                </p>
                                <AddButton
                                  label="Bài giảng"
                                  onClick={() =>
                                    setModal({
                                      type: "lesson",
                                      parentId: topic.id,
                                      parentLabel: topic.title,
                                    })
                                  }
                                />
                              </div>

                              {topic.lessons.length > 0 && (
                                <ul className="divide-y divide-slate-50 border-t border-slate-100">
                                  {topic.lessons.map((l) => (
                                    <li
                                      key={l.id}
                                      className="group flex items-center justify-between gap-3 px-3.5 py-2 text-sm"
                                    >
                                      <span className="flex min-w-0 items-center gap-2">
                                        <PlayCircle
                                          size={14}
                                          className={`flex-none ${l.videoKey ? "text-brand" : "text-slate-300"}`}
                                        />
                                        {l.videoKey && (
                                          <span className="sr-only">Đã gắn video</span>
                                        )}
                                        <span className="truncate text-slate-700">{l.title}</span>
                                        {l.isFreePreview && (
                                          <span className="inline-flex flex-none items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                                            <Sparkles size={9} /> Học thử
                                          </span>
                                        )}
                                      </span>
                                      <span className="flex flex-none items-center gap-1.5">
                                        <span className="text-xs text-slate-400">
                                          {formatDuration(l.videoDuration)}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setModal({
                                              type: "lesson-edit",
                                              parentId: topic.id,
                                              parentLabel: topic.title,
                                              lesson: l,
                                            })
                                          }
                                          aria-label="Sửa bài giảng"
                                          title="Sửa bài giảng"
                                          className="rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-brand"
                                        >
                                          <Pencil size={13} />
                                        </button>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <AdminModal
          title={MODAL_TITLE[modal.type]}
          size={modal.type === "subcourse" || modal.type === "topic" ? "md" : "lg"}
          onClose={() => setModal(null)}
        >
          {"parentLabel" in modal && (
            <p className="-mt-1 text-sm text-slate-400">
              {modal.type === "lesson-edit" ? "Chương" : "Thêm vào"}:{" "}
              <span className="font-medium text-slate-600">{modal.parentLabel}</span>
            </p>
          )}
          {(modal.type === "course" || modal.type === "course-edit") && (
            <CourseForm
              course={modal.type === "course-edit" ? modal.course : undefined}
              onDone={() => setModal(null)}
            />
          )}
          {modal.type === "subcourse" && (
            <SubCourseForm courseId={modal.parentId} onDone={() => setModal(null)} />
          )}
          {modal.type === "topic" && (
            <TopicForm subCourseId={modal.parentId} onDone={() => setModal(null)} />
          )}
          {(modal.type === "lesson" || modal.type === "lesson-edit") && (
            <LessonForm
              topicId={modal.parentId}
              lesson={modal.type === "lesson-edit" ? modal.lesson : undefined}
              onDone={() => setModal(null)}
            />
          )}
        </AdminModal>
      )}
    </div>
  );
}
