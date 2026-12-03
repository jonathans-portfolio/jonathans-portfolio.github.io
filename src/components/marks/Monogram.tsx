import { site } from "@/content/site";

/** The monogram: the designer's initial on a glossy blue tile. */
export function Monogram({
  size = 28,
  className,
  title = site.designer,
  letter = site.designer[0],
}: {
  size?: number;
  className?: string;
  title?: string | null;
  letter?: string;
  /** accepted for older call sites; the mark is self-coloured */
  ink?: string;
  gap?: string;
  accent?: string;
}) {
  const id = `mg-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22a356" />
          <stop offset="1" stopColor="#0f6b31" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="64" height="64" rx="20" fill={`url(#${id})`} />
      <rect x="3" y="3" width="58" height="29" rx="15" fill="#fff" opacity="0.14" />
      <text x="32" y="45" textAnchor="middle" fontSize="36" fontWeight="800" fill="#fff" style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.04em" }}>
        {letter}
      </text>
    </svg>
  );
}
