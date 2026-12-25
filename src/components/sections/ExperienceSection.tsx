import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageLightbox } from "@/components/shared/ImageLightbox";
import { experiences } from "@/data/portfolio";

export const ExperienceSection = () => {
  const [preview, setPreview] = useState<{
    image: string;
    title: string;
    subtitle: string;
  } | null>(null);

  return (
    <section
      id="experience"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Roles & practical experience"
        description="Student leadership, technical support, and customer-facing operations across Malaysia and Somalia."
      />

      <div className="relative">
        {/* Vertical timeline rail */}
        <span
          className="hidden sm:block absolute left-[146px] top-3 bottom-3 w-px"
          style={{ backgroundColor: "var(--border-subtle)" }}
          aria-hidden="true"
        />

        <div className="space-y-8 sm:space-y-10">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.year}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid sm:grid-cols-[128px_36px_1fr] gap-3 sm:gap-0 items-start"
            >
              {/* Date column */}
              <div className="sm:text-right sm:pr-4 pt-1">
                <p
                  className="font-mono text-[13px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {exp.year}
                </p>
                <p
                  className="text-[12px] mt-0.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {exp.duration}
                </p>
              </div>

              {/* Timeline dot */}
              <div className="hidden sm:flex justify-center pt-2 relative z-10">
                <span
                  className="w-2.5 h-2.5 rounded-full ring-4 theme-transition"
                  style={{
                    backgroundColor: index === 0 ? "var(--accent-primary)" : "var(--bg-surface)",
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: index === 0 ? "var(--accent-primary)" : "var(--text-secondary)",
                    boxShadow: "0 0 0 4px var(--bg-page)",
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Content panel */}
              <div
                className="rounded-xl border p-5 sm:p-6 theme-transition hover:border-brand/40"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                  <button
                    type="button"
                    onClick={() =>
                      setPreview({
                        image: exp.image,
                        title: exp.company,
                        subtitle: `${exp.title} · ${exp.year}`,
                      })
                    }
                    className="w-16 h-16 rounded-lg overflow-hidden border shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    style={{
                      backgroundColor: exp.imageFit === "contain" ? "#FFFFFF" : undefined,
                      borderColor: "var(--border-subtle)",
                    }}
                    aria-label={`View image for ${exp.company}`}
                  >
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className={`w-full h-full ${
                        exp.imageFit === "contain" ? "object-contain p-1.5" : "object-cover"
                      } group-hover:scale-105 transition-transform duration-300`}
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className="font-display text-[17.5px] font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {exp.title}
                      </h3>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline underline-offset-4"
                        >
                          Organization
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <p
                      className="text-[14px] font-medium mt-0.5"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      {exp.company}
                    </p>

                    <p
                      className="text-[14.5px] leading-[1.68] mt-3"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {exp.description}
                    </p>

                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="mt-3.5 space-y-2">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item.title}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[1.62]"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                              style={{ backgroundColor: "var(--accent-primary)" }}
                              aria-hidden="true"
                            />
                            <span>
                              <strong
                                className="font-semibold"
                                style={{ color: "var(--text-primary)" }}
                              >
                                {item.title}:
                              </strong>{" "}
                              {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {preview && (
        <ImageLightbox
          open={!!preview}
          onClose={() => setPreview(null)}
          image={preview.image}
          title={preview.title}
          subtitle={preview.subtitle}
        />
      )}
    </section>
  );
};
