import { bySlug } from "@/content/projects";

/**
 * A miniature of each work, drawn from the same rule that generates the full piece.
 * Used in the catalogue, the directory and the sightlines. Never a placeholder:
 * each glyph is the project's own motif.
 */
export function ProjectGlyph({ slug, className, title }: { slug: string; className?: string; title?: boolean }) {
  const p = bySlug(slug);
  if (!p) return null;
  const [a, b, c] = p.palette;
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} preserveAspectRatio="xMidYMid slice">
      {title ? <title>{p.title}</title> : null}
      <rect width="100" height="100" fill={a} />
      {MOTIFS[slug]?.(a, b, c)}
    </svg>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const MOTIFS: Record<string, (a: string, b: string, c: string) => React.ReactNode> = {
  "seven-hills-one-stride": (_a, b, c) => (
    <g fill="none" stroke={b} strokeWidth="0.8">
      {range(9).map((i) => (
        <path key={i} d={`M-5 ${78 - i * 2} C 20 ${60 - i * 6}, 30 ${40 - i * 3}, 50 ${52 - i * 5} S 80 ${30 - i * 2}, 105 ${55 - i * 4}`} opacity={1 - i * 0.08} />
      ))}
      <text x="8" y="92" fill={c} stroke="none" className="f-display" fontSize="13" fontWeight="900" fontStyle="italic">5:40</text>
    </g>
  ),
  "zero-decibels": (_a, b, c) => (
    <g>
      {range(14).map((i) => (
        <path key={i} d={`M-5 ${60 + i * 1.6} Q 50 ${40 + i * 3} 105 ${46 + i * 1.2}`} stroke={i === 9 ? c : b} strokeWidth={i === 9 ? 1.4 : 0.5} opacity={i === 9 ? 1 : 0.5} fill="none" />
      ))}
      <line x1="10" y1="22" x2="90" y2="22" stroke={b} strokeWidth="0.6" />
    </g>
  ),
  "city-mixtape": (_a, b, c) => (
    <g>
      <rect x="30" y="8" width="40" height="84" rx="5" fill={b} />
      {range(4).map((i) => (
        <rect key={i} x={33 + i * 9} y="11" width="8" height="1.4" fill={i < 2 ? "#1a1a1a" : "#ffffff"} opacity="0.8" />
      ))}
      <circle cx="50" cy="52" r="15" fill={c} />
      <path d="M38 70 Q50 58 62 70 T86 70" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    </g>
  ),
  "the-hour-made-of-glass": (_a, b, c) => (
    <g>
      <text x="50" y="62" textAnchor="middle" className="f-display" fontSize="28" fontWeight="800" fill={b}>HOUR</text>
      <rect x="32" y="22" width="36" height="56" rx="9" fill="#ffffff" fillOpacity="0.55" stroke={c} strokeWidth="0.6" />
      <rect x="35" y="25" width="6" height="50" rx="3" fill="#ffffff" fillOpacity="0.7" />
    </g>
  ),
  "lakeside-bass-assembly": (_a, b) => (
    <g fill={b}>
      {range(18).map((i) => {
        const w = 20 + 60 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21));
        return <rect key={i} x={50 - w / 2} y={10 + i * 4.5} width={w} height="3" />;
      })}
    </g>
  ),
  "boda-grand-prix": (_a, b, c) => (
    <g>
      {range(6).map((r) => range(6).map((k) => ((r + k) % 2 ? <rect key={`${r}-${k}`} x={k * 17 - 4} y={r * 9 + 50} width="17" height="9" fill={b} transform="skewX(-12)" /> : null)))}
      <text x="12" y="42" className="f-display" fontWeight="900" fontSize="36" fill={c} transform="skewX(-12)">07</text>
    </g>
  ),
  "equatorial-noon": (_a, b, c) => (
    <g>
      <circle cx="50" cy="28" r="12" fill={b} />
      <line x1="50" y1="60" x2="50" y2="84" stroke={c} strokeWidth="1" />
      <ellipse cx="50" cy="84" rx="26" ry="5" fill="none" stroke={c} strokeWidth="0.4" />
    </g>
  ),
  "soft-armour": (_a, _b, c) => (
    <g>
      <path d="M36 18 L64 18 L76 40 L70 92 L30 92 L24 40 Z" fill="#8a4b2a" />
      {range(14).map((i) => (
        <path key={i} d={`M24 ${24 + i * 5} Q 50 ${22 + i * 5 + (i % 3)} 76 ${25 + i * 5}`} stroke={c} strokeOpacity="0.25" strokeWidth="0.5" fill="none" />
      ))}
    </g>
  ),
  "the-last-ferry": (a, b, c) => (
    <g>
      {range(8).map((i) => (
        <rect key={i} x="0" y={i * 8} width="100" height="8.2" fill={i < 4 ? a : b} opacity={i < 4 ? 1 - i * 0.12 : 0.55 + i * 0.05} />
      ))}
      <rect x="0" y="64" width="100" height="36" fill={a} />
      <rect x="44" y="60" width="14" height="4" fill="#0b0d1c" />
      <rect x="49" y="61" width="2" height="1.5" fill={c} />
    </g>
  ),
  tension: (_a, b, c) => (
    <g>
      {["T", "E", "N"].map((l, i) => (
        <g key={l}>
          <path d={`M${22 + i * 28} 0 Q ${24 + i * 28} 20 ${22 + i * 28} 46`} stroke={i === 1 ? c : b} strokeWidth="0.5" fill="none" />
          <text x={22 + i * 28} y="72" textAnchor="middle" className="f-display" fontWeight="900" fontSize="30" fill={b} transform={`rotate(${(i - 1) * 9} ${22 + i * 28} 60)`}>{l}</text>
        </g>
      ))}
    </g>
  ),
  "grid-fever": (_a, b, c) => (
    <g>
      {range(5).map((r) => range(5).map((k) => {
        const d = Math.hypot(r - 3, k - 2);
        const s = 14 - Math.max(0, 3 - d) * 2;
        return r === 3 && k === 2 ? <circle key={`${r}${k}`} cx={k * 19 + 12} cy={r * 19 + 12} r="8" fill={c} /> : <rect key={`${r}${k}`} x={k * 19 + 12 - s / 2} y={r * 19 + 12 - s / 2} width={s} height={s} fill={b} transform={`rotate(${Math.max(0, 3 - d) * 8} ${k * 19 + 12} ${r * 19 + 12})`} />;
      }))}
    </g>
  ),
  "notes-on-rain": (_a, b, c) => (
    <g>
      {range(12).map((i) => (
        <line key={i} x1={8 + i * 8} y1="0" x2={0 + i * 8} y2="70" stroke={i % 3 ? c : b} strokeWidth="0.8" strokeDasharray="2 1.5" />
      ))}
      <text x="8" y="90" className="f-serif" fontStyle="italic" fontSize="17" fill={b}>Rain</text>
    </g>
  ),
  salt: (_a, b, c) => (
    <g stroke={b} strokeWidth="0.5">
      {range(3).map((z) => range(3).map((x) => (
        <g key={`${x}${z}`}>
          <circle cx={32 + x * 14 - z * 7} cy={36 + z * 9 - 0} r={(x + z) % 2 ? 2.4 : 1.4} fill={(x + z) % 2 ? b : c} />
        </g>
      )))}
      <text x="50" y="86" textAnchor="middle" className="f-display" fontSize="9" letterSpacing="4" fill={b} stroke="none">SALT</text>
    </g>
  ),
  "orbit-market-2081": (_a, b, c) => (
    <g fill="none">
      {range(4).map((i) => (
        <ellipse key={i} cx="50" cy="50" rx={12 + i * 10} ry={6 + i * 5} stroke={i === 2 ? b : c} strokeWidth="0.6" transform="rotate(-18 50 50)" />
      ))}
      <circle cx="50" cy="50" r="4" fill={b} />
      <circle cx="80" cy="38" r="2" fill={b} />
    </g>
  ),
  "taxi-park-dream": (a, b, c) => (
    <g>
      <rect width="100" height="100" fill={b} />
      <circle cx="74" cy="22" r="8" fill={c} />
      <rect x="14" y="30" width="34" height="14" rx="5" fill={c} />
      <rect x="52" y="46" width="30" height="12" rx="5" fill={a} />
      {range(7).map((i) => (
        <path key={i} d={`M${6 + i * 14} 100 L${6 + i * 14} 80 l3 -6 l3 6 l0 20`} fill={c} />
      ))}
    </g>
  ),
  "specimen-in-motion": (_a, b, c) => (
    <g>
      {range(4).map((i) => (
        <text key={i} x={12 + i * 22} y="62" className="f-display" fontWeight={300 + i * 200} fontSize="30" fill={i === 2 ? c : b} style={{ fontVariationSettings: `"wdth" ${50 + i * 30}` }}>a</text>
      ))}
    </g>
  ),
  laterite: (_a, b, c) => (
    <g>
      {range(90).map((i) => {
        const t = i * 0.7;
        const r = 26 + Math.sin(i * 1.7) * 6;
        return <circle key={i} cx={50 + Math.cos(t) * r} cy={50 + Math.sin(t) * r} r={0.4 + (i % 4) * 0.25} fill={i % 5 ? b : c} />;
      })}
    </g>
  ),
  monoliths: (_a, b, c) => (
    <g>
      {range(4).map((i) => (
        <polygon key={i} points={`${16 + i * 20},84 ${28 + i * 20},84 ${30 + i * 20},${30 + (i % 2) * 10} ${18 + i * 20},${34 + (i % 2) * 10}`} fill={i === 3 ? c : b} />
      ))}
    </g>
  ),
  "liquid-signal": (_a, b, c) => (
    <g fill="none" strokeWidth="1.2">
      {range(7).map((i) => (
        <path key={i} d={`M0 ${30 + i * 7} C 25 ${20 + i * 9}, 55 ${55 + i * 2}, 100 ${28 + i * 8}`} stroke={i % 2 ? b : c} opacity="0.8" />
      ))}
    </g>
  ),
  "logo-stings": (_a, b) => (
    <g>
      {["#c2ee4f", "#3ddc97", "#ffc233", "#ffb71b", "#0e7c58", "#10b981", "#38bdf8", "#c19a5b"].map((col, i) => (
        <rect key={col} x={14 + (i % 4) * 19} y={i < 4 ? 26 : 56} width="15" height="15" rx="4" fill={col} opacity={i === 2 ? 1 : 0.85} />
      ))}
      <circle cx="50" cy="48" r="12" fill={b} />
      <path d="M46.5 42.5 L56 48 L46.5 53.5 Z" fill="#0b0b10" />
      <rect x="14" y="80" width="72" height="1.4" rx="0.7" fill={b} opacity="0.25" />
      <rect x="14" y="80" width="30" height="1.4" rx="0.7" fill={b} />
    </g>
  ),
  "aural-one": (_a, b, c) => (
    <g fill="none" stroke={b} strokeWidth="3">
      <path d="M28 58 C 28 20, 72 20, 72 58" />
      <rect x="20" y="52" width="16" height="28" rx="7" fill={b} />
      <rect x="64" y="52" width="16" height="28" rx="7" fill={b} />
      <circle cx="72" cy="52" r="3" fill={c} stroke="none" />
    </g>
  ),
  "ring-zero": (_a, b, c) => (
    <g fill="none" stroke={b} strokeWidth="0.6">
      <circle cx="50" cy="50" r="24" strokeWidth="5" />
      <circle cx="50" cy="50" r="30" strokeDasharray="1 2" />
      <line x1="10" y1="50" x2="90" y2="50" strokeDasharray="4 2 1 2" />
      <rect x="47" y="23" width="6" height="4" fill={c} stroke="none" />
    </g>
  ),
  kiti: (_a, b, c) => (
    <g fill="none" stroke={b} strokeWidth="0.8">
      <path d="M30 76 L30 44 L56 30 L56 62 Z" />
      <path d="M30 60 L56 46 L76 56 L50 70 Z" fill={c} fillOpacity="0.15" />
      <path d="M50 70 L50 86 M76 56 L76 72 M56 62 L56 78" />
    </g>
  ),
  "elgon-altitude": (_a, b, c) => (
    <g fill="none" strokeWidth="0.7">
      {range(8).map((i) => (
        <path key={i} d={`M${8 + i * 3} 90 Q 50 ${10 + i * 9} ${92 - i * 3} 90`} stroke={i === 5 ? c : b} />
      ))}
    </g>
  ),
  "ziwa-line": (_a, b, c) => (
    <g fill="none">
      <path d="M8 70 L30 70 Q38 70 42 62 L50 46 Q54 38 62 38 L92 38" stroke={b} strokeWidth="5" />
      {[[8, 70], [42, 62], [62, 38], [92, 38]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={i === 2 ? c : b} stroke="#0b4f6c" strokeWidth="1.5" />
      ))}
    </g>
  ),
  "hush-hours": (a, b, c) => (
    <g>
      {range(5).map((i) => (
        <g key={i}>
          <circle cx={14 + i * 18} cy="50" r="7" fill={c} />
          <circle cx={14 + i * 18 + (i - 2) * 3.4} cy="50" r="7" fill={a} />
        </g>
      ))}
      <text x="50" y="80" textAnchor="middle" className="f-serif" fontStyle="italic" fontSize="10" fill={b}>hush</text>
    </g>
  ),
  soko: (_a, b, c) => (
    <g>
      <rect x="30" y="10" width="40" height="80" rx="6" fill="#ffffff" stroke={b} strokeWidth="1" />
      <circle cx="42" cy="28" r="5" fill={c} />
      <rect x="50" y="25" width="14" height="2" fill={b} />
      {range(3).map((i) => (
        <rect key={i} x="35" y={42 + i * 13} width="30" height="9" rx="2" fill={i === 1 ? b : "#f1e6d2"} />
      ))}
    </g>
  ),
  gridpulse: (_a, b, c) => (
    <g>
      <path d="M10 70 Q50 10 90 70" fill="none" stroke={c} strokeWidth="1" />
      {range(8).map((i) => (
        <rect key={i} x={14 + i * 9.5} y={86 - (10 + ((i * 37) % 23))} width="6" height={10 + ((i * 37) % 23)} fill={b} />
      ))}
    </g>
  ),
  cabin: (_a, b, c) => (
    <g>
      <path d="M8 74 Q50 34 92 74" fill="none" stroke={b} strokeOpacity="0.3" strokeWidth="6" />
      <path d="M8 74 Q30 52 54 46" fill="none" stroke={c} strokeWidth="6" />
      <text x="50" y="70" textAnchor="middle" className="f-display" fontWeight="600" fontSize="16" fill={b}>48</text>
    </g>
  ),
};
