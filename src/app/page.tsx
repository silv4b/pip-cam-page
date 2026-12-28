import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import FeatureShowcase from "@/components/FeatureShowcase";
import Features from "@/components/Features";
import Shortcuts from "@/components/Shortcuts";
import Download from "@/components/Download";
import UseCases from "@/components/UseCases";
import Faq from "@/components/Faq";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhySection />
        <FeatureShowcase />
        <Features />
        <Shortcuts />
        <Download />
        <UseCases />
        <Faq />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
