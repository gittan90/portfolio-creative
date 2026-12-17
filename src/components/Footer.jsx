import { useEffect, useRef, useState } from "react";
import Eyebrow from "./ui/Eyebrow";
import { FOOTER, PROFILE } from "../data/content";

const COPIED_MESSAGE_MS = 2500;

export default function Footer() {
  const { headline } = FOOTER;
  const headingRef = useRef(null);
  const copiedTimer = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  /** Kopierar adressen. Länken öppnar dessutom mejlprogrammet om det finns. */
  const handleEmailClick = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(
        () => setCopied(false),
        COPIED_MESSAGE_MS
      );
    } catch {
      // Kopiering stöds inte: mailto-länken fungerar ändå.
    }
  };

  const floatStyle = (delay) => ({
    animationDelay: `${delay}s`,
    animationDuration: "1.1s",
    animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
  });

  return (
    <footer className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-40 md:px-16 md:pt-[200px]">
      <h2
        id="contact"
        ref={headingRef}
        className="m-0 scroll-mt-12 overflow-hidden pb-4 text-[clamp(96px,20.8vw,300px)] font-medium leading-[0.9] tracking-[-0.065em]"
      >
        <a
          href={`mailto:${PROFILE.email}`}
          onClick={handleEmailClick}
          aria-label={`Email ${PROFILE.firstName} ${PROFILE.lastName}`}
          className="group flex w-fit cursor-pointer flex-wrap gap-x-[0.22em]"
        >
          <span
            style={floatStyle(0)}
            className={`inline-block transition-colors group-hover:text-accent group-focus-visible:text-accent motion-reduce:translate-y-0 ${
              visible ? "animate-reveal" : "translate-y-[115%]"
            }`}
          >
            {headline.lead.trim()}
          </span>
          <span
            style={floatStyle(0.14)}
            className={`inline-block text-accent transition-colors group-hover:text-ink group-focus-visible:text-ink motion-reduce:translate-y-0 ${
              visible ? "animate-reveal" : "translate-y-[115%]"
            }`}
          >
            {headline.accent}
          </span>
        </a>
      </h2>

      <p
        role="status"
        className="mt-2 min-h-5 font-mono text-[13px] uppercase tracking-[0.02em] text-accent"
      >
        {copied ? `${PROFILE.email} copied ✓` : ""}
      </p>

      <div className="mt-12 flex flex-col gap-8 border-t border-ink pt-6 md:mt-16 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={handleEmailClick}
            className="block text-xl tracking-[-0.02em] hover:text-accent md:text-2xl"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.phone.href}
            className="block text-[15px] text-body hover:text-accent"
          >
            {PROFILE.phone.label}
          </a>
        </div>

        {PROFILE.links.length > 0 && (
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[15px] font-medium">
            {PROFILE.links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1 underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline"
                >
                  {label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <Eyebrow as="span">
          © {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}
        </Eyebrow>
      </div>
    </footer>
  );
}
