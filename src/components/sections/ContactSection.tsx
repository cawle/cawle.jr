import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile, topSocialLinks } from "@/data/portfolio";

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://getform.io/f/broxyyza", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast({
          title: "Message sent",
          description: "Thank you for reaching out. I'll reply as soon as I can.",
        });
        form.reset();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3500);
      } else {
        throw new Error("Failed to send message");
      }
    } catch {
      toast({
        title: "Could not send message",
        description: `Please try again or email me directly at ${profile.email}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: "Phone",
      value: profile.phoneDisplay,
      href: profile.phoneHref,
      icon: Phone,
    },
    {
      label: "WhatsApp",
      value: profile.phoneDisplay,
      href: profile.whatsappHref,
      icon: FaWhatsapp,
    },
    {
      label: "Location",
      value: profile.addressFull,
      href: null,
      icon: MapPin,
    },
  ];

  const socialProfiles = topSocialLinks.filter(
    (s) => s.id === "github" || s.id === "linkedin"
  );

  return (
    <section
      id="contact"
      className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t theme-transition"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeading
        index="07"
        eyebrow="Contact"
        title="Get in touch"
        description="If you'd like to discuss software engineering roles, data science collaborations, or a project idea, feel free to send a note or reach out directly."
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Direct Contact Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div
            className="rounded-xl border divide-y overflow-hidden theme-transition"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {contactMethods.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-3.5 px-5 py-4">
                  <Icon className="w-[17px] h-[17px] text-brand mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.08em]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-[14px] font-medium mt-0.5 break-all sm:break-words"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "WhatsApp" ? "_blank" : undefined}
                  rel={item.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                  className="block transition-colors hover:bg-hover/70"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.label}
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {content}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            {socialProfiles.map((profileLink) => {
              const Icon = profileLink.id === "github" ? Github : Linkedin;
              return (
                <a
                  key={profileLink.id}
                  href={profileLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-[13.5px] font-medium theme-transition hover:bg-hover hover:border-brand/45"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Icon className="w-4 h-4 text-brand" />
                  {profileLink.label}
                </a>
              );
            })}
          </div>

          <p
            className="text-[13.5px] leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I usually reply within 24 hours. For urgent questions, WhatsApp or email is the fastest way to reach me.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="rounded-xl border p-6 sm:p-8 space-y-5 theme-transition"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {/* Spam honeypot */}
            <input type="hidden" name="_gotcha" style={{ display: "none" }} />

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="text-[13px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Name
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your name"
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border theme-transition focus-visible:ring-1 focus-visible:ring-primary"
                  style={{
                    backgroundColor: "var(--bg-page)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="text-[13px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Email
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border theme-transition focus-visible:ring-1 focus-visible:ring-primary"
                  style={{
                    backgroundColor: "var(--bg-page)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="text-[13px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Subject
              </label>
              <Input
                id="contact-subject"
                name="subject"
                required
                placeholder="What is this regarding?"
                disabled={isSubmitting}
                className="h-11 rounded-lg border theme-transition focus-visible:ring-1 focus-visible:ring-primary"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="text-[13px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Write your message here..."
                disabled={isSubmitting}
                className="rounded-lg border resize-none theme-transition focus-visible:ring-1 focus-visible:ring-primary"
                style={{
                  backgroundColor: "var(--bg-page)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-[14px] font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Message sent
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {isSubmitted && (
                <p
                  className="text-[13px]"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Thank you — I received your message.
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
