import { db } from "@/lib/mock-db";
import CourseManager from "@/components/admin/CourseManager";

export const dynamic = "force-dynamic";

export default function AdminCoursesPage() {
  return <CourseManager courses={db.courses.getAll()} />;
}
