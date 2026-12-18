import Eyebrow from "./ui/Eyebrow";
import RevealText from "./RevealText";
import { PROFILE } from "../data/content";

const TEXT_START = 2.8;

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-[1440px] flex-col justify-center gap-10 px-6 pb-16 pt-12 md:min-h-[calc(100svh-5.375rem)] md:gap-12 md:px-16"
    >
      <div className="w-fit overflow-hidden">
        <div
          style={{ animationDelay: `${TEXT_START}s` }}
          className="animate-reveal motion-reduce:animate-none"
        >
          <Eyebrow>{PROFILE.role}</Eyebrow>
        </div>
      </div>

      <RevealText
        words={[PROFILE.firstName, PROFILE.lastName]}
        accent="."
        className="text-[clamp(64px,12.5vw,180px)] font-medium tracking-[-0.06em]"
      />

      <div className="max-w-[540px] space-y-5 text-xl font-normal leading-[1.35] tracking-[-0.015em] text-ink md:max-w-[680px] md:text-[26px]">
        <p className="overflow-hidden">
          <span
            style={{ animationDelay: `${TEXT_START + 0.12}s` }}
            className="block animate-reveal motion-reduce:animate-none"
          >
            {PROFILE.introLead}
            <br />
            <em className="italic">{PROFILE.introItalic}</em>
          </span>
        </p>

        <p className="overflow-hidden">
          <span
            style={{ animationDelay: `${TEXT_START + 0.22}s` }}
            className="block animate-reveal motion-reduce:animate-none"
          >
            {PROFILE.introBody}
          </span>
        </p>
      </div>
    </section>
  );
}
