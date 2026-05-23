import type { Metadata } from "next";
import PathFinderPage from "@/components/path-finder/PathFinderPage";

export const metadata: Metadata = {
  title: "Student Path Finder | Find Your Ideal Career Path | Bright Path Consultancy",
  description: "Use our interactive Student Path Finder to discover the best career path, college, and branch based on your interests, scores, and preferences. Free guidance tool.",
};

export default function PathFinder() {
  return <PathFinderPage />;
}
