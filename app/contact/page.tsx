import type { Metadata } from "next";
import ContactPageComp from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Bright Path Consultancy",
  description: "Contact Bright Path Consultancy for free admission guidance. Call 8459606708 or WhatsApp us for personalized counseling in Pune.",
};

export default function ContactPage() {
  return (
    <div style={{ paddingTop: "var(--space-12)" }}>
      <ContactPageComp />
    </div>
  );
}
