import portrait from "../assets/Anna-bw.png";
import Eyebrow from "./ui/Eyebrow";
import { ABOUT } from "../data/content";

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Renderar text med angivna fraser i accentfärg. */
function HighlightedText({ text, phrases }) {
  if (phrases.length === 0) return text;

  const pattern = new RegExp(`(${phrases.map(escapeRegExp).join("|")})`, "g");

  return text.split(pattern).map((part, index) =>
    phrases.includes(part) ? (
      <span key={index} className="text-accent">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function About() {
  const { statement, highlights = [] } = ABOUT;

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pt-28 md:px-16 md:pt-36">
      <div
        id="about"
        className="grid -scroll-mt-6 items-start gap-12 border-t border-line pt-16 md:grid-cols-[4fr_7fr] md:gap-16 md:pt-20"
      >
        <div className="w-full max-w-[420px] overflow-hidden bg-panel md:mt-2.5">
          <img
            src={portrait}
            alt={ABOUT.portraitAlt}
            className="block aspect-[4/5] w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h2 className="mb-8 text-[32px] font-medium leading-[1.1] tracking-[-0.035em] text-ink md:text-[46px]">
              {statement.lead.map((line) => (
                <span key={line} className="block">
                  <HighlightedText
                    text={line}
                    phrases={statement.highlights ?? []}
                  />
                </span>
              ))}
            </h2>

            <div className="mb-12 max-w-[560px] space-y-5 text-[17px] leading-[1.65] text-body">
              {ABOUT.body.map((paragraph) => (
                <p key={paragraph}>
                  <HighlightedText text={paragraph} phrases={highlights} />
                </p>
              ))}
            </div>
          </div>

          <dl className="m-0 border-b border-line">
            {ABOUT.facts.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-6 border-t border-line py-4 text-[15px]"
              >
                <dt>
                  <Eyebrow as="span">{label}</Eyebrow>
                </dt>
                <dd className="m-0 text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
