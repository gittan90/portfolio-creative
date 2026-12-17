/** Liten versal monospace-etikett (sektionsrubriker, metadata). */
export default function Eyebrow({ as: Tag = "p", className = "", children }) {
  return (
    <Tag
      className={`font-mono text-[14px] uppercase tracking-[0.02em] text-muted ${className}`}
    >
      {children}
    </Tag>
  );
}
