import { notFound } from "next/navigation";
import { db } from "@/lib/mock-db";
import SubCourseDetail from "@/components/course/SubCourseDetail";

export default async function SubCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = db.courses.getSubCourse(id);
  if (!found) notFound();

  return <SubCourseDetail course={found.course} subCourse={found.subCourse} />;
}
