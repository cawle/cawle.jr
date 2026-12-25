import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export const Footer = () => {
  return (
    <footer
      className="border-t py-8 mt-8 theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p
          className="text-[13px]"
          style={{ color: "var(--text-secondary)" }}
        >
          © {new Date().getFullYear()} {profile.name} · {profile.brand}
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted hover:text-brand theme-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
