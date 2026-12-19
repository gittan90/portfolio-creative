import { useEffect, useState } from "react";
import Eyebrow from "./ui/Eyebrow";

const VIDEO_PATTERN = /\.(mp4|mov|webm)(\?.*)?$/i;

function Media({ src, title, contain, naturalSize, itemClass, stageClass }) {
  if (VIDEO_PATTERN.test(src)) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-transparent px-4 py-6 md:px-6 md:py-8">
        <div className="w-full max-w-[94%] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="overflow-hidden rounded-t-xl border-[5px] border-[#1d1d1f] bg-[#1d1d1f] shadow-[0_18px_40px_rgba(0,0,0,0.12)] md:border-[6px]">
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
          <div className="relative mx-[-4%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#e2e3e5] to-[#b8b9bd] shadow-[0_10px_24px_rgba(0,0,0,0.14)] md:h-3">
            <div className="mx-auto h-1 w-14 rounded-b-sm bg-[#9fa1a6]" />
          </div>
        </div>
      </div>
    );
  }

  if (itemClass) {
    return (
      <div
        className={`flex ${
          stageClass || "h-[550px]"
        } w-full items-center justify-center bg-transparent py-3`}
      >
        <img
          src={src}
          alt={`${title} showcase`}
          loading="lazy"
          className={`object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] ${itemClass}`}
        />
      </div>
    );
  }

  if (naturalSize) {
    return (
      <div className="flex w-full items-center justify-center overflow-hidden bg-transparent py-2">
        <img
          src={src}
          alt={`${title} mockup`}
          loading="lazy"
          className="h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (contain) {
    return (
      <div className="flex h-full w-full items-center justify-center overflow-hidden">
        <img
          src={src}
          alt={`${title} showcase`}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <img
        src={src}
        alt={`${title} mockup`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function ProjectCard({ project, aspectClass = "aspect-[4/3]" }) {
  const {
    title,
    category,
    year,
    headline,
    desc,
    outcome,
    stack,
    media,
    contain,
    naturalSize,
    stageClass,
  } = project;

  const [slideIndex, setSlideIndex] = useState(0);

  const slides = Array.isArray(media) ? media : [media];
  const hasMultiple = slides.length > 1;
  const currentItem = slides[slideIndex] ?? slides[0];

  const currentSrc =
    typeof currentItem === "object" && currentItem !== null
      ? currentItem.src
      : currentItem;
  const currentContain =
    typeof currentItem === "object" &&
    currentItem !== null &&
    "contain" in currentItem
      ? currentItem.contain
      : contain;
  const currentItemClass =
    typeof currentItem === "object" &&
    currentItem !== null &&
    "className" in currentItem
      ? currentItem.className
      : undefined;

  const prevSlide = () =>
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () =>
    setSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (!hasMultiple) return;
    slides.forEach((item) => {
      const url = typeof item === "object" && item !== null ? item.src : item;
      if (url && !VIDEO_PATTERN.test(url)) {
        const img = new Image();
        img.src = url;
      }
    });
  }, [hasMultiple, slides]);

  const formatNumber = (num) => String(num).padStart(2, "0");

  const mediaContent = (
    <Media
      key={currentSrc}
      src={currentSrc}
      title={title}
      contain={currentContain}
      naturalSize={naturalSize}
      itemClass={currentItemClass}
      stageClass={stageClass}
    />
  );

  return (
    <article className="flex flex-col">
      {/* 1. Media + redaktionell bildbläddrare */}
      <div>
        {hasMultiple ? (
          <button
            type="button"
            onClick={nextSlide}
            aria-label={`Next image for ${title}`}
            className={`group relative block ${
              naturalSize ? "" : aspectClass
            } w-full cursor-pointer overflow-visible bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
          >
            {mediaContent}
          </button>
        ) : (
          <div
            className={`group relative block ${
              naturalSize ? "" : aspectClass
            } w-full overflow-visible bg-transparent`}
          >
            {mediaContent}
          </div>
        )}

        {/* Reserverad radhöjd så rubriker linjerar vågrätt oavsett antal bilder */}
        <div className="mt-6 flex h-5 items-center gap-4 text-[13px] tracking-[-0.01em] text-ink">
          {hasMultiple && (
            <>
              <span className="font-mono tabular-nums text-body">
                {formatNumber(slideIndex + 1)} / {formatNumber(slides.length)}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                className="cursor-pointer text-body transition-colors hover:text-ink focus-visible:text-accent focus-visible:outline-none"
              >
                Prev.
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="cursor-pointer font-medium text-ink transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>

      {/* 2. Titel + kategori */}
      <div className="mb-3 mt-5 flex flex-col gap-1">
        <h3 className="text-[26px] font-medium tracking-[-0.03em] md:text-[30px]">
          {title}
        </h3>
        <Eyebrow as="span" className="whitespace-normal">
          {category} · {year}
        </Eyebrow>
      </div>

      {/* 3. Headline + Beskrivning + Resultat */}
      <div>
        <p className="text-[15px] font-medium leading-relaxed">{headline}</p>
        {Array.isArray(desc) ? (
          desc.map((paragraph, index) => (
            <p
              key={index}
              className={`${
                index === 0 ? "mt-2" : "mt-3"
              } text-[15px] leading-relaxed text-body`}
            >
              {paragraph}
            </p>
          ))
        ) : (
          <p className="mt-2 text-[15px] leading-relaxed text-body">{desc}</p>
        )}
        {outcome && (
          <p className="mt-2 text-[15px] leading-relaxed text-body">
            <span className="font-medium text-ink">Result: </span>
            {outcome}
          </p>
        )}
      </div>

      {/* 4. Stack */}
      {stack && (
        <Eyebrow className="mt-4 flex flex-wrap gap-x-2 gap-y-1">
          {stack.split(" • ").map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-x-2">
              {index > 0 && <span aria-hidden="true">•</span>}
              <span>{tag}</span>
            </span>
          ))}
        </Eyebrow>
      )}
    </article>
  );
}
