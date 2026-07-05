import { db } from "@/lib/mock-db";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCourse from "@/components/home/FeaturedCourse";

export default function HomePage() {
  const courses = db.courses.getAll();
  const featured = courses[0]; // khoá ưu tiên (lớp gần thi nhất)
  const instructorOf = (createdBy: string) => db.users.findById(createdBy)?.fullName ?? "Giáo viên";

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-8">
      <HeroBanner course={featured} instructor={instructorOf(featured.createdBy)} />

      {/* Mỗi khoá năm một section khoá con */}
      {courses.map((course) => (
        <FeaturedCourse key={course.id} course={course} instructor={instructorOf(course.createdBy)} />
      ))}
    </div>
  );
}
