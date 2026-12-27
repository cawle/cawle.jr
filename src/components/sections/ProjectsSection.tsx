import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, Github, ExternalLink, X, Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  projects,
  projectCategories,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ProjectImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center text-[12px] font-mono",
          className
        )}
        style={{
          backgroundColor: "var(--bg-sidebar)",
          color: "var(--text-secondary)",
        }}
      >
        Preview unavailable
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const isAllView = activeCategory === "All";
  const heroFeatured = isAllView ? filtered.slice(0, 2) : [];
  const secondaryFeatured = isAllView ? filtered.slice(2, 5) : [];
  const archiveProjects = isAllView ? filtered.slice(5) : filtered;

  return (
    <section
      id="projects"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-9">
        <div className="[&>div]:mb-0">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Selected work"
            description="Click any project image to view full details, tech stack, and links."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border self-start md:self-auto theme-transition shrink-0"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterActive"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-md"
                    style={{ backgroundColor: "var(--bg-sidebar)" }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-12"
        >
          {/* Tier 1: Large Clean Image Showcases */}
          {heroFeatured.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6 sm:gap-7">
              {heroFeatured.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col rounded-xl border overflow-hidden theme-transition hover:border-brand/45"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    style={{
                      backgroundColor: "var(--bg-sidebar)",
                      borderColor: "var(--border-subtle)",
                    }}
                    aria-label={`Open details for ${project.title}`}
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    <span
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm"
                      style={{
                        backgroundColor: "rgba(17, 24, 32, 0.78)",
                        color: "#FFFFFF",
                        backdropFilter: "blur(6px)",
                      }}
                      aria-hidden="true"
                    >
                      <Maximize2 className="w-3 h-3" />
                      View details
                    </span>
                  </button>

                  <div className="p-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span
                        className="font-mono text-[11px] uppercase tracking-[0.1em]"
                        style={{ color: "var(--accent-primary)" }}
                      >
                        {project.highlightNote ?? project.category}
                      </span>
                      <h3 className="mt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="font-display text-[17.5px] font-semibold leading-snug text-left hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {project.title}
                        </button>
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-1">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source code`}
                          title="Source code"
                          className="w-8 h-8 rounded-lg flex items-center justify-center border text-ink-muted hover:text-ink hover:bg-hover transition-colors"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          title="Live demo"
                          className="w-8 h-8 rounded-lg flex items-center justify-center border text-brand hover:bg-hover transition-colors"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tier 2: Data Science & NLP Trio */}
          {secondaryFeatured.length > 0 && (
            <div>
              <p
                className="font-mono text-[11.5px] uppercase tracking-[0.12em] mb-4"
                style={{ color: "var(--text-secondary)" }}
              >
                AI, Data Science & NLP
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {secondaryFeatured.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col rounded-xl border overflow-hidden theme-transition hover:border-brand/45"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      style={{
                        backgroundColor: "var(--bg-sidebar)",
                        borderColor: "var(--border-subtle)",
                      }}
                      aria-label={`Open details for ${project.title}`}
                    >
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                      />
                      <span
                        className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{
                          backgroundColor: "rgba(17, 24, 32, 0.78)",
                          color: "#FFFFFF",
                        }}
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-4 flex items-start justify-between gap-3 flex-1">
                      <div className="min-w-0">
                        <span
                          className="font-mono text-[10.5px] uppercase tracking-[0.1em]"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          {project.category}
                        </span>
                        <h3 className="mt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="font-display text-[15.5px] font-semibold leading-snug text-left hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {project.title}
                          </button>
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="w-7 h-7 mt-1 rounded-md flex items-center justify-center text-ink-muted hover:text-brand shrink-0 transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Tier 3: More Projects / Filtered Category Grid */}
          {archiveProjects.length > 0 && (
            <div>
              {isAllView && (
                <p
                  className="font-mono text-[11.5px] uppercase tracking-[0.12em] mb-4"
                  style={{ color: "var(--text-secondary)" }}
                >
                  More Projects
                </p>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {archiveProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col rounded-xl border overflow-hidden theme-transition hover:border-brand/45"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      style={{
                        backgroundColor: "var(--bg-sidebar)",
                        borderColor: "var(--border-subtle)",
                      }}
                      aria-label={`Open details for ${project.title}`}
                    >
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                      />
                      <span
                        className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{
                          backgroundColor: "rgba(17, 24, 32, 0.78)",
                          color: "#FFFFFF",
                        }}
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-4 flex items-start justify-between gap-3 flex-1">
                      <div className="min-w-0">
                        <span
                          className="font-mono text-[10.5px] uppercase tracking-[0.1em]"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          {project.highlightNote ?? project.category}
                        </span>
                        <h3 className="mt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="font-display text-[15.5px] font-semibold leading-snug text-left hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {project.title}
                          </button>
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 pt-1">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code`}
                            className="w-7 h-7 rounded-md flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="w-7 h-7 rounded-md flex items-center justify-center text-brand hover:opacity-80 transition-opacity"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Editorial Split Project Detail Modal */}
      <DialogPrimitive.Root
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <AnimatePresence>
          {selectedProject && (
            <DialogPrimitive.Portal forceMount>
              <DialogPrimitive.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[3px]"
                />
              </DialogPrimitive.Overlay>

              <DialogPrimitive.Content asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
                >
                  <div
                    className="relative pointer-events-auto w-full max-w-5xl max-h-[88vh] rounded-2xl border shadow-2xl overflow-hidden flex flex-col lg:grid lg:grid-cols-12 theme-transition"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {/* Close Button */}
                    <DialogPrimitive.Close
                      aria-label="Close project details"
                      className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full border flex items-center justify-center shadow-sm transition-colors hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <X className="w-4 h-4" />
                    </DialogPrimitive.Close>

                    {/* Left: Framed Full Image Preview */}
                    <div
                      className="lg:col-span-7 flex items-center justify-center p-5 sm:p-7 border-b lg:border-b-0 lg:border-r shrink-0"
                      style={{
                        backgroundColor: "var(--bg-sidebar)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div
                        className="w-full overflow-hidden rounded-xl border shadow-sm flex items-center justify-center"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                        }}
                      >
                        <ProjectImage
                          src={selectedProject.image}
                          alt={selectedProject.title}
                          className="w-full max-h-[42vh] lg:max-h-[68vh] object-contain"
                        />
                      </div>
                    </div>

                    {/* Right: Structured Editorial Details */}
                    <div className="lg:col-span-5 flex flex-col min-h-0 overflow-y-auto p-6 sm:p-8 pr-12 lg:pr-14">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-md font-mono text-[11px] font-medium uppercase tracking-[0.08em]"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            color: "var(--accent-primary)",
                          }}
                        >
                          {selectedProject.highlightNote ?? selectedProject.category}
                        </span>
                        {selectedProject.highlightNote && (
                          <span
                            className="font-mono text-[11px] uppercase tracking-[0.08em]"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {selectedProject.category}
                          </span>
                        )}
                      </div>

                      <DialogPrimitive.Title
                        className="font-display text-xl sm:text-2xl font-bold leading-[1.22] tracking-tight"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {selectedProject.title}
                      </DialogPrimitive.Title>

                      {(selectedProject.role || selectedProject.status) && (
                        <div
                          className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {selectedProject.role && (
                            <span>
                              <strong
                                className="font-semibold"
                                style={{ color: "var(--text-primary)" }}
                              >
                                Role:
                              </strong>{" "}
                              {selectedProject.role}
                            </span>
                          )}
                          {selectedProject.status && (
                            <span>
                              <strong
                                className="font-semibold"
                                style={{ color: "var(--text-primary)" }}
                              >
                                Status:
                              </strong>{" "}
                              {selectedProject.status}
                            </span>
                          )}
                        </div>
                      )}

                      <DialogPrimitive.Description
                        className="mt-4 text-[14.5px] leading-[1.72]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {selectedProject.description}
                      </DialogPrimitive.Description>

                      {selectedProject.details && selectedProject.details.length > 0 && (
                        <div
                          className="mt-5 pt-5 border-t"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <p
                            className="font-mono text-[11px] uppercase tracking-[0.12em] mb-2.5"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            Key Features & Responsibilities
                          </p>
                          <ul className="space-y-2">
                            {selectedProject.details.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[13.5px] leading-[1.6]"
                                style={{ color: "var(--text-secondary)" }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                  style={{ backgroundColor: "var(--accent-primary)" }}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div
                        className="mt-6 pt-5 border-t"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <p
                          className="font-mono text-[11px] uppercase tracking-[0.12em] mb-2.5"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          Technologies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md border font-mono text-[12px]"
                              style={{
                                backgroundColor: "var(--bg-page)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-primary)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(selectedProject.github || selectedProject.demo) && (
                        <div
                          className="mt-auto pt-6 flex flex-wrap gap-3"
                        >
                          {selectedProject.github && (
                            <a
                              href={selectedProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] font-medium border theme-transition hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                              style={{
                                backgroundColor: "var(--bg-page)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-primary)",
                              }}
                            >
                              <Github className="w-4 h-4" />
                              Source Code
                            </a>
                          )}
                          {selectedProject.demo && (
                            <a
                              href={selectedProject.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Live Demo
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          )}
        </AnimatePresence>
      </DialogPrimitive.Root>
    </section>
  );
};
