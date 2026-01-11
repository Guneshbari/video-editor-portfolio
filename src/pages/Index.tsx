import { lazy, Suspense } from "react";
import HeroSection from "@/components/HeroSection";
import ThemeToggle from "@/components/ThemeToggle";

const ProjectsSection = lazy(() => import("@/components/ProjectsSection"));
const SkillsSection = lazy(() => import("@/components/SkillsSection"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));

const SectionLoader = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-accent-coral/30 border-t-accent-coral rounded-full animate-spin" />
  </div>
);

const Index = () => {
  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <ThemeToggle />
      <HeroSection />
      <Suspense fallback={<SectionLoader />}>
        <ProjectsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <SkillsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <ContactSection />
      </Suspense>
      
      {/* Footer */}
      <footer className="py-6 px-6 text-center text-sm text-muted-foreground border-t border-border">
        <p>© 2026 cruststufff. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default Index;
