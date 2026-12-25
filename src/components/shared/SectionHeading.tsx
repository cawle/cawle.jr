import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 sm:mb-10"
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className="font-mono text-[11.5px] font-medium tracking-[0.08em]"
          style={{ color: "var(--accent-primary)" }}
        >
          {index}
        </span>
        <span
          className="h-px w-6"
          style={{ backgroundColor: "var(--border-subtle)" }}
          aria-hidden="true"
        />
        <span
          className="text-[11.5px] font-mono uppercase tracking-[0.14em]"
          style={{ color: "var(--text-secondary)" }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-[1.18]"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-3 max-w-2xl text-[15px] sm:text-[15.5px] leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
