import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Moon, Sun, Menu, ArrowDownRight, Download } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  topSocialLinks,
  profile,
  type SocialLinkItem,
  type NavSectionId,
} from "@/data/portfolio";
import type { ThemeMode } from "@/hooks/useTheme";

interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onNavigate: (id: NavSectionId) => void;
}

function SocialIcon({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "github":
      return <Github className="w-[17px] h-[17px]" />;
    case "linkedin":
      return <Linkedin className="w-[17px] h-[17px]" />;
    case "email":
      return <Mail className="w-[17px] h-[17px]" />;
    case "whatsapp":
      return <FaWhatsapp className="w-[17px] h-[17px]" />;
    default:
      return null;
  }
}

export const TopBar = ({
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onNavigate,
}: TopBarProps) => {
  return (
    <header
      className="sticky top-0 z-30 h-16 border-b backdrop-blur-md theme-transition"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-page) 86%, transparent)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="h-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between lg:justify-end">
        {/* Mobile-only menu button & compact brand */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-1 rounded-lg flex items-center justify-center border text-ink hover:bg-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <Menu className="w-[18px] h-[18px]" />
          </button>
          <span
            className="inline-flex items-center gap-2 font-display font-bold text-sm tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            <span aria-hidden="true" className="text-base leading-none">
              🦌
            </span>
            {profile.brand}
          </span>
        </div>

        {/* Download CV + Explore Projects + Social icons + Theme toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium border theme-transition hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <Download className="w-3.5 h-3.5 text-brand" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary mr-1"
          >
            Explore Projects
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>

          <span
            className="hidden sm:block h-5 w-px mr-1"
            style={{ backgroundColor: "var(--border-subtle)" }}
            aria-hidden="true"
          />

          <div className="flex items-center gap-0.5 sm:gap-1">
            {topSocialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "email" ? undefined : "_blank"}
                rel={link.id === "email" ? undefined : "noopener noreferrer"}
                aria-label={link.label}
                title={link.label}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-muted hover:text-brand hover:bg-hover theme-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <SocialIcon id={link.id} />
              </a>
            ))}
          </div>

          <span
            className="h-5 w-px mx-1.5 sm:mx-2"
            style={{ backgroundColor: "var(--border-subtle)" }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="w-9 h-9 rounded-lg flex items-center justify-center border text-ink-muted hover:text-ink hover:bg-hover theme-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -25, opacity: 0, scale: 0.85 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 25, opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-center"
              >
                {theme === "dark" ? (
                  <Sun className="w-[16px] h-[16px] text-brand" />
                ) : (
                  <Moon className="w-[16px] h-[16px]" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
};
