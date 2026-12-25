import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  FolderKanban,
  Layers,
  GraduationCap,
  Award,
  Mail,
  X,
  MapPin,
} from "lucide-react";
import { navItems, profile, type NavSectionId } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const iconMap: Record<NavSectionId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  about: User,
  experience: Briefcase,
  projects: FolderKanban,
  skills: Layers,
  education: GraduationCap,
  certifications: Award,
  contact: Mail,
};

interface SidebarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5 group">
      <motion.span
        className="text-3xl leading-none select-none inline-block shrink-0"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        🦌
      </motion.span>
      <div className="flex flex-col min-w-0">
        <span className="font-bold text-gray-900 dark:text-gray-100 tracking-tight text-xl leading-tight truncate">
          {profile.brand}
        </span>
        <div className="h-0.5 w-8 bg-gradient-to-r from-gray-400 to-transparent group-hover:w-full transition-all duration-500 mt-0.5" />
      </div>
    </div>
  );
}

function NavList({
  activeSection,
  onSelect,
}: {
  activeSection: NavSectionId;
  onSelect: (id: NavSectionId) => void;
}) {
  return (
    <nav aria-label="Primary sections" className="flex flex-col gap-1">
      {navItems.map((item) => {
        const Icon = iconMap[item.id];
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-left theme-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isActive
                ? "text-ink"
                : "text-ink-muted hover:text-ink hover:bg-hover/80"
            )}
            style={
              isActive
                ? {
                    backgroundColor: "var(--bg-surface)",
                    boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
                  }
                : undefined
            }
          >
            {isActive && (
              <motion.span
                layoutId="sidebarActiveIndicator"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                style={{ backgroundColor: "var(--accent-primary)" }}
                aria-hidden="true"
              />
            )}
            <Icon
              className={cn(
                "w-[17px] h-[17px] shrink-0 transition-colors duration-200",
                isActive ? "text-brand" : "text-ink-muted group-hover:text-ink"
              )}
            />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export const Sidebar = ({
  activeSection,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) => {
  const handleSelect = (id: NavSectionId) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-[244px] border-r z-40 theme-transition"
        style={{
          backgroundColor: "var(--bg-sidebar)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="px-6 pt-7 pb-6">
          <button
            type="button"
            onClick={() => handleSelect("home")}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            aria-label="Go to top"
          >
            <BrandMark />
          </button>
        </div>

        <div className="flex-1 px-4 py-2 overflow-y-auto">
          <NavList activeSection={activeSection} onSelect={handleSelect} />
        </div>

        <div
          className="px-6 py-5 border-t theme-transition"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div
            className="flex items-start gap-2 text-[12px] leading-snug"
            style={{ color: "var(--text-secondary)" }}
          >
            <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-brand" />
            <span>{profile.locationShort}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 left-0 z-50 w-[272px] max-w-[82vw] flex flex-col border-r shadow-xl lg:hidden theme-transition"
              style={{
                backgroundColor: "var(--bg-sidebar)",
                borderColor: "var(--border-subtle)",
              }}
              aria-label="Mobile navigation"
            >
              <div
                className="flex items-center justify-between px-5 py-5 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <button
                  type="button"
                  onClick={() => handleSelect("home")}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                >
                  <BrandMark />
                </button>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-muted hover:text-ink hover:bg-hover transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 px-4 py-5 overflow-y-auto">
                <NavList activeSection={activeSection} onSelect={handleSelect} />
              </div>

              <div
                className="px-5 py-4 border-t"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div
                  className="flex items-center gap-2 text-[12px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-brand" />
                  <span>{profile.locationShort}</span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
