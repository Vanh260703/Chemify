import { db } from "@/lib/mock-db";
import MyCoursesView, { type PurchasedCourse } from "@/components/course/MyCoursesView";

export default function MyCoursesPage() {
  // Catalog rút gọn từ mock-db (server-side); view client lọc theo enrollments của user
  const catalog: PurchasedCourse[] = db.courses.getAll().map((c) => ({
    id: c.id,
    title: c.title,
    targetYear: c.targetYear,
    year: c.year,
    subCourses: c.subCourses.map((sc) => ({
      id: sc.id,
      title: sc.title,
      lessonCount: sc.topics.reduce((n, t) => n + t.lessons.length, 0),
    })),
  }));

  return <MyCoursesView catalog={catalog} />;
}
