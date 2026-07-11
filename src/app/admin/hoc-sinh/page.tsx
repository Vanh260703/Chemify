import { db } from "@/lib/mock-db";
import StudentTable from "@/components/admin/StudentTable";

export const dynamic = "force-dynamic";

export default function AdminStudentsPage() {
  const students = db.users.getStudents().map((s) => ({
    id: s.id,
    fullName: s.fullName,
    email: s.email,
    phone: s.phone,
    createdAt: s.createdAt,
    courses: (s.enrollments ?? []).map(
      (e) => db.courses.getById(e.courseId)?.targetYear.toUpperCase() ?? "—",
    ),
    progress: db.admin.studentProgressStat(s.id),
  }));

  return <StudentTable students={students} />;
}
