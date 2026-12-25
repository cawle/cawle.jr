import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageLightbox } from "@/components/shared/ImageLightbox";
import { education } from "@/data/portfolio";

export const EducationSection = () => {
  const [preview, setPreview] = useState<{
    image: string;
    title: string;
    subtitle: string;
  } | null>(null);

  return (
    <section
      id="education"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="05"
        eyebrow="Education"
        title="Academic background"
        description="Formal education from primary school in Somalia through university studies in Computer Science and Data Science in Malaysia."
      />

      <div
        className="rounded-xl border divide-y overflow-hidden theme-transition"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        {education.map((edu, index) => (
          <motion.article
            key={`${edu.institution}-${edu.year}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-[120px_76px_1fr] gap-4 sm:gap-5 p-5 sm:p-6 items-start"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div className="pt-0.5">
              <span
                className="font-mono text-[12.5px] font-medium"
                style={{
                  color: index === 0 ? "var(--accent-primary)" : "var(--text-secondary)",
                }}
              >
                {edu.year}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setPreview({
                  image: edu.image,
                  title: edu.institution,
                  subtitle: `${edu.title} · ${edu.year}`,
                })
              }
              className="w-16 h-16 rounded-lg overflow-hidden border shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{
                backgroundColor: "var(--bg-page)",
                borderColor: "var(--border-subtle)",
              }}
              aria-label={`View image for ${edu.institution}`}
            >
              <img
                src={edu.image}
                alt={edu.institution}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>

            <div className="min-w-0">
              <h3
                className="font-display text-[17.5px] font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {edu.title}
              </h3>

              {edu.specialization && (
                <p
                  className="text-[13.5px] font-medium mt-0.5"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {edu.specialization}
                </p>
              )}

              <p
                className="text-[14.5px] mt-1"
                style={{ color: "var(--text-primary)" }}
              >
                {edu.institution}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[12.5px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {edu.location}
                </span>

                {edu.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline underline-offset-4"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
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
