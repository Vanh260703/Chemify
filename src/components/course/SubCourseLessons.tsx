"use client";

import type { SubCourse } from "@/types/course";
import TopicAccordion from "./TopicAccordion";
import { useSubCourseProgress } from "@/hooks/useLesson";

export default function SubCourseLessons({
  subCourse,
  courseId,
}: {
  subCourse: SubCourse;
  courseId: string;
}) {
  const { data: progressMap } = useSubCourseProgress(subCourse.id);

  return (
    <div className="mt-8 space-y-3">
      {subCourse.topics.map((topic, ti) => (
        <TopicAccordion
          key={topic.id}
          topic={topic}
          index={ti}
          courseId={courseId}
          progressMap={progressMap}
          defaultOpen={ti === 0}
        />
      ))}
    </div>
  );
}
