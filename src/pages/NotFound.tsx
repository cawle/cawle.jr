import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div
      className="flex min-h-screen items-center justify-center px-6 theme-transition"
      style={{
        backgroundColor: "var(--bg-page)",
        color: "var(--text-primary)",
      }}
    >
      <div
        className="text-center max-w-md w-full rounded-xl border p-8 sm:p-10"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <p
          className="font-mono text-xs uppercase tracking-[0.14em] mb-3"
          style={{ color: "var(--accent-primary)" }}
        >
          404
        </p>
        <h1 className="font-display text-2xl font-bold mb-2">Page not found</h1>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: "var(--text-secondary)" }}
        >
          The page you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Return home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
