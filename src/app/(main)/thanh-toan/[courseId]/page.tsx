import { notFound } from "next/navigation";
import { db } from "@/lib/mock-db";
import CheckoutView from "@/components/checkout/CheckoutView";

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = db.courses.getById(courseId);
  if (!course) notFound();

  return <CheckoutView course={course} />;
}
