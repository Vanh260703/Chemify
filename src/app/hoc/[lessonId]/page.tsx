import { notFound } from "next/navigation";
import { db } from "@/lib/mock-db";
import LearnView from "@/components/video/LearnView";

export default async function LearnPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const found = db.courses.findLesson(lessonId);
  if (!found) notFound();

  return (
    <LearnView
      courseId={found.course.id}
      courseTitle={found.course.title}
      subCourse={found.subCourse}
      lesson={found.lesson}
    />
  );
}
