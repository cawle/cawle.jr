import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ZoomIn } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageLightbox } from "@/components/shared/ImageLightbox";
import { awards, certifications } from "@/data/portfolio";

export const CertificationsSection = () => {
  const [preview, setPreview] = useState<{
    image: string;
    title: string;
    subtitle: string;
  } | null>(null);

  return (
    <section
      id="certifications"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="06"
        eyebrow="Credentials"
        title="Awards & certifications"
        description="Academic honors, research recognition, community leadership awards, and completed certificates."
      />

      {/* Awards */}
      <div className="mb-14">
        <p
          className="font-mono text-[11.5px] uppercase tracking-[0.12em] mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          Awards & Honors
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <motion.article
              key={`${award.title}-${award.year}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-xl border overflow-hidden theme-transition hover:border-brand/45"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setPreview({
                    image: award.image,
                    title: award.title,
                    subtitle: `${award.organization} · ${award.year}`,
                  })
                }
                className="relative aspect-[16/10] overflow-hidden border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                style={{
                  backgroundColor: "var(--bg-sidebar)",
                  borderColor: "var(--border-subtle)",
                }}
                aria-label={`Inspect ${award.title}`}
              >
                <img
                  src={award.image}
                  alt={award.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />
                <span
                  className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    backgroundColor: "rgba(17, 24, 32, 0.72)",
                    color: "#FFFFFF",
                  }}
                  aria-hidden="true"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="p-5 flex flex-col flex-1">
                <span
                  className="font-mono text-[11.5px] font-medium"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {award.year}
                </span>
                <h3
                  className="font-display text-[16.5px] font-semibold leading-snug mt-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {award.title}
                </h3>
                <p
                  className="text-[13px] font-medium mt-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {award.organization}
                </p>
                <p
                  className="text-[13.5px] leading-relaxed mt-2.5 flex-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {award.description}
                </p>

                {award.link && (
                  <div
                    className="pt-4 mt-4 border-t"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-brand hover:underline underline-offset-4"
                    >
                      View record
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <p
          className="font-mono text-[11.5px] uppercase tracking-[0.12em] mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          Certifications & Workshops
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, index) => (
            <motion.article
              key={`${cert.title}-${cert.year}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-xl border overflow-hidden theme-transition hover:border-brand/45"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setPreview({
                    image: cert.image,
                    title: cert.title,
                    subtitle: `${cert.institution} · ${cert.year}`,
                  })
                }
                className="relative aspect-[4/3] overflow-hidden border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                style={{
                  backgroundColor: "var(--bg-sidebar)",
                  borderColor: "var(--border-subtle)",
                }}
                aria-label={`Inspect ${cert.title} certificate`}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />
              </button>

              <div className="p-4 flex flex-col flex-1">
                <span
                  className="font-mono text-[11px] font-medium"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {cert.year}
                </span>
                <h3
                  className="font-display text-[14.5px] font-semibold leading-snug mt-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {cert.title}
                </h3>
                <p
                  className="text-[12.5px] leading-snug mt-1 flex-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {cert.institution}
                </p>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-brand hover:underline underline-offset-4 mt-3"
                  >
                    Verify
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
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
