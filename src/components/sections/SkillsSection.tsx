import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skillGroups, aiAutomation, mlAlgorithms } from "@/data/portfolio";

export const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="04"
        eyebrow="Skills"
        title="Technical capabilities"
        description="Languages, frameworks, data tools, and machine learning methods I have used across academic and personal projects."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl border p-6 flex flex-col theme-transition"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <h3
              className="font-display text-[16px] font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {group.category}
            </h3>
            <p
              className="text-[13px] leading-relaxed mt-1.5 mb-5"
              style={{ color: "var(--text-secondary)" }}
            >
              {group.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md text-[12.5px] font-medium border theme-transition hover:border-brand/50"
                  style={{
                    backgroundColor: "var(--bg-page)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Automation & AI Agents */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 rounded-xl border p-6 sm:p-7 theme-transition"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
          <h3
            className="font-display text-[16px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {aiAutomation.title}
          </h3>
          <span
            className="font-mono text-[11.5px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {aiAutomation.meta}
          </span>
        </div>
        <p
          className="text-[13.5px] leading-relaxed mb-5 max-w-[72ch]"
          style={{ color: "var(--text-secondary)" }}
        >
          {aiAutomation.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {aiAutomation.items.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md text-[12.5px] font-medium border theme-transition hover:border-brand/50"
              style={{
                backgroundColor: "var(--bg-page)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* ML Algorithms Index */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 rounded-xl border p-6 sm:p-7 theme-transition"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <h3
            className="font-display text-[16px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Machine Learning & AI Methods
          </h3>
          <span
            className="font-mono text-[11.5px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Coursework & applied modeling
          </span>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
          {mlAlgorithms.map((algo) => (
            <li
              key={algo}
              className="flex items-center gap-2.5 text-[13.5px]"
              style={{ color: "var(--text-secondary)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--accent-primary)" }}
                aria-hidden="true"
              />
              <span style={{ color: "var(--text-primary)" }}>{algo}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};
