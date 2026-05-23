import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Bright Path Consultancy",
  description: "Learn about Bright Path Consultancy — our vision, mission, and why we are Pune's most trusted admission guidance firm for Engineering, MBBS, and MBA courses.",
};

export default function About() {
  return <AboutPage />;
}
