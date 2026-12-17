import { useId, useState } from "react";
import Eyebrow from "./ui/Eyebrow";
import { CASE_STUDY_SECTIONS } from "../data/content";

const VIDEO_PATTERN = /\.(mp4|mov|webm)(\?.*)?$/i;

/** Antal rader kortet delar med grannkortet via subgrid. Håll i synk med barnen nedan. */
const ROW_COUNT = 6;

function Media({ src, title }) {
  if (VIDEO_PATTERN.test(src)) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-[92%] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="overflow-hidden rounded-t-xl border-[5px] border-[#1d1d1f] bg-[#1d1d1f] shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:border-[6px]">
            <video
              src={src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={`${title} preview`}
              className="block aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="relative mx-[-4%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#e2e3e5] to-[#b8b9bd] shadow-[0_12px_28px_rgba(0,0,0,0.22)] md:h-3">
            <div className="mx-auto h-1 w-14 rounded-b-sm bg-[#9fa1a6]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${title} mockup`}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    />
  );
}

export default function ProjectCard({ project }) {
  const {
    title,
    category,
    year,
    headline,
    desc,
    outcome,
    stack,
    media,
    caseStudy,
  } = project;

  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = () => setOpen((isOpen) => !isOpen);

  return (
    <article
      className="grid grid-rows-subgrid"
      style={{ gridRow: `span ${ROW_COUNT}` }}
    >
      {/* 1. Media */}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? "Close" : "Read"} case study: ${title}`}
        className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EBEBEB] p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Media src={media} title={title} />
      </button>

      {/* 2. Titel + kategori */}
      <div className="mb-2 mt-6 flex items-baseline justify-between gap-4">
        <h3 className="text-[28px] font-medium tracking-[-0.03em] md:text-[32px]">
          {title}
        </h3>
        <Eyebrow as="span" className="shrink-0">
          {category} · {year}
        </Eyebrow>
      </div>

      {/* 3. Headline + Beskrivning + Resultat (samlat så avståndet alltid är tajt) */}
      <div>
        <p className="text-[15px] font-medium leading-relaxed">{headline}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-body">{desc}</p>
        {outcome && (
          <p className="mt-2 text-[15px] leading-relaxed text-body">
            <span className="font-medium text-ink">Result: </span>
            {outcome}
          </p>
        )}
      </div>

      {/* 4. Stack */}
      <div>{stack && <Eyebrow className="mt-4">{stack}</Eyebrow>}</div>

      {/* 5. Knapp */}
      <div>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-medium transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {open ? "Close case study" : "Read case study"}
          <span
            aria-hidden="true"
            className={`inline-block transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </div>

      {/* 6. Case study (utfällbar) */}
      <div
        id={panelId}
        aria-hidden={!open}
        className={`grid pb-16 transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <dl className="mt-8 grid gap-6 border-t border-line pt-6">
            {CASE_STUDY_SECTIONS.map(({ key, label }) => (
              <div key={key}>
                <dt className="mb-2.5 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
                  {label}
                </dt>
                <dd className="m-0 text-[15px] leading-relaxed text-body">
                  {caseStudy[key]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
