import { notFound } from "next/navigation";
import { db } from "@/lib/mock-db";
import StudentProgressView from "@/components/admin/StudentProgressView";

export const dynamic = "force-dynamic";

export default async function StudentProgressPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = db.admin.getStudentProgress(id);
  if (!data) notFound();

  return <StudentProgressView data={data} />;
}
