import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import TechStackSection from "@/components/TechStackSection";

export default function Home() {
  return (
    <div className="page-background text-slate-950" id="top">
      <div aria-hidden="true" className="ambient-background-layer" />
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <TechStackSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
