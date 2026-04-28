import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { GoogleMapSection } from "@/components/GoogleMapSection";
import { HeroSection } from "@/components/HeroSection";
import { InvestmentSection } from "@/components/InvestmentSection";
import { Layout } from "@/components/Layout";
import { ProcessSection } from "@/components/ProcessSection";
import { PropertiesSection } from "@/components/PropertiesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SmartSearchBar } from "@/components/SmartSearchBar";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { useEffect } from "react";

function useScrollAnimations() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".animate-on-scroll");
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    for (const el of els) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  });
}

export default function App() {
  useScrollAnimations();

  return (
    <Layout>
      <HeroSection />
      <SmartSearchBar />
      <ServicesSection />
      <PropertiesSection />
      <WhyChooseUsSection />
      <InvestmentSection />
      <TestimonialsSection />
      <ProcessSection />
      <ContactSection />
      <GoogleMapSection />
      <FooterSection />
    </Layout>
  );
}
