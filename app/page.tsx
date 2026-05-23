import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustBadges from "@/components/home/TrustBadges";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import ExamsSection from "@/components/home/ExamsSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Bright Path Consultancy | Engineering & MBBS Admission Guidance Pune",
  description:
    "Bright Path Consultancy — Expert admission guidance for Engineering, MBBS, MBA & Diploma. NEET, JEE, MHT-CET counseling. Serving students all over Pune. Your Dream, Our Guidance.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesSection />
      <WhyChooseUsSection />
      <ExamsSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
