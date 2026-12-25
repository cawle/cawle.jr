import { useState, useEffect, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/shared/Footer";
import { useTheme } from "@/hooks/useTheme";
import { navItems, type NavSectionId } from "@/data/portfolio";

const Index = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-spy for left sidebar active indicator
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + viewportHeight >= docHeight - 80) {
        setActiveSection("contact");
        return;
      }

      const probe = scrollY + 180;
      let current: NavSectionId = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen theme-transition"
        style={{
          backgroundColor: "var(--bg-page)",
          color: "var(--text-primary)",
        }}
      >
        {/* Fixed Left Sidebar + Mobile Drawer */}
        <Sidebar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Main Content Column */}
        <div className="lg:pl-[244px] flex flex-col min-h-screen">
          <TopBar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onNavigate={handleNavigate}
          />

          <HeroSection />

          <main className="flex-1 w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <EducationSection />
            <CertificationsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
};

export default Index;
