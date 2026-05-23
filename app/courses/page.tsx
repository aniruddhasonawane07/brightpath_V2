import type { Metadata } from "next";
import CoursesPage from "@/components/courses/CoursesPage";

export const metadata: Metadata = {
  title: "Courses & Admission Guidance | Bright Path Consultancy",
  description: "Complete admission guidance for Engineering, MBBS, MBA, and Diploma courses. Learn eligibility, popular colleges, and the admission process.",
};

export default function Courses() {
  return <CoursesPage />;
}
