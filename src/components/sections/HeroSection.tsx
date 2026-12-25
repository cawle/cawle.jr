import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Github, Linkedin, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { profile, topSocialLinks } from "@/data/portfolio";

interface HeroSectionProps {
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
}

export const HeroSection = ({
  mp4Src = "/hero-bg.mp4",
  webmSrc,
  posterSrc = "/hero-poster.svg",
}: HeroSectionProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = (reduced: boolean) => {
      if (reduced) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Ignore autoplay restrictions gracefully
        });
      }
    };

    syncPlayback(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => syncPlayback(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <section
      id="home"
      className="w-full"
      aria-label="Home showcase"
    >
      {/* Full-width edge-to-edge video frame with fixed balanced height */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-[58vw] max-h-[600px] min-h-[240px] overflow-hidden border-b bg-[#111820] theme-transition"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {!videoError ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            aria-hidden="true"
            className="block w-full h-full object-cover object-center transition-opacity duration-500"
            style={{ opacity: videoReady ? 1 : 0.92 }}
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            <source src={mp4Src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={posterSrc}
            alt="Portfolio showcase"
            className="block w-full h-full object-cover object-center"
          />
        )}
      </motion.div>

      {/* Location & Small Social Icons Below the Video */}
      <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex items-center gap-2 text-[13.5px] font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            <MapPin className="w-4 h-4 text-brand shrink-0" />
            <span>{profile.locationShort}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {topSocialLinks.map((social) => {
              const Icon =
                social.id === "github"
                  ? Github
                  : social.id === "linkedin"
                  ? Linkedin
                  : social.id === "email"
                  ? Mail
                  : FaWhatsapp;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={social.id === "email" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={social.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center border text-ink-muted hover:text-brand hover:bg-hover theme-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
