import { useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile } from "@/data/portfolio";

export const AboutSection = () => {
  const [imgSrc, setImgSrc] = useState(profile.aboutPortrait);

  return (
    <section
      id="about"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="01"
        eyebrow="About"
        title="Background & approach"
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Editorial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          <figure
            className="rounded-xl overflow-hidden border theme-transition"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="aspect-[4/5] overflow-hidden bg-hover">
              <img
                src={imgSrc}
                alt={profile.name}
                className="w-full h-full object-cover object-[52%_20%]"
                onError={() => {
                  if (imgSrc !== profile.heroPortrait) {
                    setImgSrc(profile.heroPortrait);
                  }
                }}
              />
            </div>
            <figcaption
              className="px-4 py-3.5 border-t theme-transition"
              style={{
                borderColor: "var(--border-subtle)",
              }}
            >
              <p
                className="text-[13.5px] font-semibold leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {profile.name}
              </p>
              <p
                className="font-mono text-[11px] leading-snug mt-1"
                style={{ color: "var(--accent-primary)" }}
              >
                {profile.role}
              </p>
            </figcaption>
          </figure>
        </motion.div>

        {/* Editorial Biography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-6"
        >
          <div className="space-y-4 max-w-[65ch]">
            {profile.bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-[16.5px] sm:text-[17.5px] leading-[1.7] font-normal"
                    : "text-[15.5px] leading-[1.72]"
                }
                style={{
                  color: index === 0 ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] font-medium border theme-transition hover:bg-hover hover:border-brand/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <Download className="w-4 h-4 text-brand" />
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
