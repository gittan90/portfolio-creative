/**
 * Ett block i accentfärg sveper in från vänster och täcker raden (och den
 * valfria `strip` som ligger under) och sveper sedan ut åt höger. Texten
 * avtäcks av blockets bakkant, så den syns aldrig bakom blocket.
 * `accent` är ett valfritt avslutande tecken som hoppar in efter svepet.
 * Med prefers-reduced-motion visas allt direkt, utan animation.
 */
export default function RevealText({
  as: Tag = "h1",
  words,
  accent = "",
  strip = null,
  className = "",
}) {
  const label = `${words.join(" ")}${accent}`;

  return (
    <Tag
      aria-label={label}
      className={`relative w-fit max-w-full py-[0.06em] leading-[0.95] ${className}`}
    >
      <span
        aria-hidden="true"
        className="block animate-sweep-text motion-reduce:animate-none"
      >
        {words.join(" ")}
        <span className="inline-block animate-pop text-accent motion-reduce:animate-none">
          {accent}
        </span>
      </span>

      {strip && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[0.17em] bottom-[0.18em] flex animate-sweep-strip motion-reduce:hidden"
        >
          {strip}
        </span>
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[0.17em] bottom-[0.18em] animate-sweep-block bg-accent motion-reduce:hidden"
      />
    </Tag>
  );
}
