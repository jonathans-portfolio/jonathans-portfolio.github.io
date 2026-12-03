import { bigShoulders } from "@/fonts/bigShoulders";
import { bodoni } from "@/fonts/bodoni";
import { interTight } from "@/fonts/interTight";

/**
 * Eleven posters, each composed in code at 500 × 700 units.
 * Every name, event, film and product on them is fictional.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const ANY = { fontFamily: "var(--font-display)" };
const SERIF = { fontFamily: "var(--font-serif)" };
const MONO = { fontFamily: "var(--font-mono)" };
const BOD = { fontFamily: bodoni.style.fontFamily };
const BIG = { fontFamily: bigShoulders.style.fontFamily };
const INTER = { fontFamily: interTight.style.fontFamily };

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 500 700" className="block h-full w-full" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/* 05 · Lakeside Bass Assembly: the word is the waveform */
function LakesideBass() {
  const N = 44;
  const top = 214;
  const h = 232;
  return (
    <Frame label="Poster: Lakeside Bass Assembly, a fictional lakeside festival. The word BASS is sliced into a sub-bass waveform.">
      <rect width="500" height="700" fill="#101418" />
      <defs>
        {range(N).map((i) => (
          <clipPath key={i} id={`lb-${i}`}>
            <rect x="0" y={top + (i * h) / N} width="500" height={h / N + 0.6} />
          </clipPath>
        ))}
      </defs>
      <text x="30" y="52" style={MONO} fontSize="11" letterSpacing="2.4" fill="#3cf2c8">THE LAKESHORE · 3 NIGHTS · 12–14 MARCH</text>
      <line x1="30" y1="66" x2="470" y2="66" stroke="#3cf2c8" strokeOpacity="0.4" />
      {range(N).map((i) => {
        const v = i / N;
        const sx = 0.62 + 0.42 * Math.abs(Math.sin(v * Math.PI * 2.2 + 0.4)) * (0.75 + 0.25 * Math.cos(v * 7));
        return (
          <g key={i} clipPath={`url(#lb-${i})`}>
            <text x="250" y={top + h - 6} textAnchor="middle" fontSize="310" fontWeight="900" fill={i >= 20 && i <= 22 ? "#3cf2c8" : "#f2efe8"} style={{ ...ANY, fontVariationSettings: '"wdth" 60' }} transform={`translate(250 0) scale(${sx.toFixed(3)} 1) translate(-250 0)`}>
              BASS
            </text>
          </g>
        );
      })}
      <text x="30" y="505" fontSize="34" fontWeight="800" fill="#f2efe8" style={{ ...ANY, fontVariationSettings: '"wdth" 150' }}>LAKESIDE</text>
      <text x="30" y="540" fontSize="34" fontWeight="300" fill="#3cf2c8" style={{ ...ANY, fontVariationSettings: '"wdth" 150' }}>ASSEMBLY</text>
      {[
        ["FRI", "Nalu Sound System · Low Tide Choir"],
        ["SAT", "Owino Dub Society · Kito b2b Ama"],
        ["SUN", "The Ferry Men · Ssezi · sunrise set"],
      ].map(([d, l], i) => (
        <g key={d}>
          <text x="30" y={586 + i * 22} style={MONO} fontSize="11" fill="#3cf2c8">{d}</text>
          <text x="72" y={586 + i * 22} style={MONO} fontSize="11" fill="#f2efe8">{l}</text>
        </g>
      ))}
      <text x="30" y="672" style={MONO} fontSize="8" letterSpacing="1.5" fill="#f2efe8" fillOpacity="0.5">FICTIONAL EVENT · POSTER STUDY · 40–120 HZ ONLY</text>
    </Frame>
  );
}

/* 06 · Boda Grand Prix */
function BodaGP() {
  return (
    <Frame label="Poster: Boda Grand Prix, a fictional safety-first parade of motorcycle taxis, with a chequered flag in perspective and a race plate number 07.">
      <rect width="500" height="700" fill="#ffd400" />
      {/* chequer in perspective */}
      {range(7).map((r) => {
        const y0 = 470 + Math.pow(r / 7, 1.6) * 230;
        const y1 = 470 + Math.pow((r + 1) / 7, 1.6) * 230;
        return range(12).map((c) =>
          (r + c) % 2 ? (
            <polygon
              key={`${r}-${c}`}
              points={`${c * 46 - 40 + r * 6},${y0} ${(c + 1) * 46 - 40 + r * 6},${y0} ${(c + 1) * 46 - 40 + (r + 1) * 6 - 20},${y1} ${c * 46 - 40 + (r + 1) * 6 - 20},${y1}`}
              fill="#141310"
            />
          ) : null,
        );
      })}
      <g transform="skewX(-12)">
        <text x="78" y="290" fontSize="210" fontWeight="900" fill="#141310" style={BIG}>BODA</text>
        <text x="88" y="362" fontSize="70" fontWeight="800" fill="#e4002b" style={BIG} letterSpacing="2">GRAND PRIX</text>
      </g>
      {/* speed slants */}
      {range(6).map((i) => (
        <line key={i} x1={30} y1={392 + i * 12} x2={30 + 150 - i * 18} y2={392 + i * 12} stroke="#141310" strokeWidth="4" />
      ))}
      {/* race plate */}
      <g transform="translate(326 372) rotate(-6)">
        <rect width="140" height="100" rx="14" fill="#fff" stroke="#e4002b" strokeWidth="7" />
        <text x="70" y="86" textAnchor="middle" fontSize="96" fontWeight="900" fill="#141310" style={BIG}>07</text>
      </g>
      <text x="30" y="60" style={MONO} fontSize="11" letterSpacing="2" fill="#141310">SUN 3 MAY · CITY SQUARE → HILLTOP</text>
      <text x="30" y="80" style={MONO} fontSize="11" letterSpacing="2" fill="#141310">HELMETS ON · SPEED OFF · A PARADE, NOT A RACE</text>
    </Frame>
  );
}

/* 07 · Equatorial Noon */
function EquatorialNoon() {
  return (
    <Frame label="Poster: Equatorial Noon. A vermilion sun directly above a sundial gnomon that casts no shadow.">
      <rect width="500" height="700" fill="#f1ead8" />
      <circle cx="250" cy="180" r="74" fill="#d9472b" />
      <ellipse cx="250" cy="560" rx="170" ry="38" fill="none" stroke="#1b1a17" strokeWidth="1" />
      {range(13).map((i) => {
        const a = Math.PI * (i / 12);
        const x = 250 - Math.cos(a) * 170;
        const y = 560 + Math.sin(a) * 38;
        return <line key={i} x1={x} y1={y} x2={250 - Math.cos(a) * 156} y2={560 + Math.sin(a) * 34.8} stroke="#1b1a17" strokeWidth="1" />;
      })}
      <line x1="250" y1="430" x2="250" y2="560" stroke="#1b1a17" strokeWidth="2" />
      <circle cx="250" cy="560" r="3" fill="#1b1a17" />
      <text x="250" y="355" textAnchor="middle" fontSize="40" fontStyle="italic" fill="#1b1a17" style={SERIF}>Equatorial Noon</text>
      <text x="250" y="385" textAnchor="middle" fontSize="14" fill="#1b1a17" style={SERIF}>At noon on the equinox, nothing here casts a shadow.</text>
      <text x="250" y="650" textAnchor="middle" style={MONO} fontSize="10" letterSpacing="2" fill="#1b1a17">LATITUDE 0° · OPEN DAY 20 MARCH · 12:00</text>
    </Frame>
  );
}

/* 08 · Soft Armour */
function SoftArmour() {
  return (
    <Frame label="Poster: Soft Armour, a fictional fashion capsule. A sculptural coat silhouette cut from a procedural barkcloth texture, under a Didone masthead.">
      <defs>
        <filter id="sa-bark" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.38" numOctaves="4" seed="8" />
          <feColorMatrix values="0 0 0 0 0.54  0 0 0 0 0.29  0 0 0 0 0.16  0 0 0 1.4 -0.1" />
        </filter>
        <clipPath id="sa-coat">
          <path d="M196 168 Q250 158 304 168 L372 196 Q398 206 404 238 L440 520 Q442 534 428 536 L398 540 Q388 540 386 528 L362 330 L366 612 Q300 626 250 622 Q200 626 134 612 L138 330 L114 528 Q112 540 102 540 L72 536 Q58 534 60 520 L96 238 Q102 206 128 196 Z" />
        </clipPath>
      </defs>
      <rect width="500" height="700" fill="#efe4d2" />
      <g clipPath="url(#sa-coat)">
        <rect width="500" height="700" fill="#7a3f22" />
        <rect width="500" height="700" filter="url(#sa-bark)" />
      </g>
      <path d="M250 250 L250 620" stroke="#1d1410" strokeOpacity="0.4" strokeWidth="1.2" />
      <path d="M204 170 L250 252 L296 170" fill="none" stroke="#1d1410" strokeOpacity="0.55" strokeWidth="1.4" />
      <path d="M204 170 L226 210 L214 222 M296 170 L274 210 L286 222" fill="none" stroke="#1d1410" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M138 330 L136 600 M362 330 L364 600" stroke="#1d1410" strokeOpacity="0.3" strokeWidth="1" />
      {[300, 380, 460].map((y) => (
        <circle key={y} cx="262" cy={y} r="4" fill="#1d1410" fillOpacity="0.6" />
      ))}
      <text x="250" y="104" textAnchor="middle" fontSize="68" fontWeight="500" fill="#1d1410" style={BOD} letterSpacing="2">SOFT ARMOUR</text>
      <text x="250" y="132" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#1d1410" style={BOD}>a capsule in barkcloth tones, tailored hard</text>
      <text x="250" y="664" textAnchor="middle" style={MONO} fontSize="9" letterSpacing="3" fill="#1d1410">CAPSULE 01 · AUTUMN / WINTER · KAMPALA</text>
    </Frame>
  );
}

/* 09 · The Last Ferry */
function LastFerry() {
  const sky = ["#1d2240", "#262a4b", "#323356", "#463b5c", "#5f435f", "#7b4b5e", "#9a545a", "#b96155", "#d4704f", "#e9824e", "#f28b50", "#f6b27a"];
  return (
    <Frame label="Poster: The Last Ferry, a fictional film. A posterised dusk over a great lake with one tiny ferry and a single lit window.">
      {sky.map((c, i) => (
        <rect key={c} x="0" y={i * 36} width="500" height="37" fill={c} />
      ))}
      <circle cx="320" cy="420" r="26" fill="#f6d8a8" />
      <rect x="0" y="432" width="500" height="268" fill="#1a1d36" />
      {range(9).map((i) => (
        <rect key={i} x={320 - 30 + (i % 3) * 6 - i * 2} y={442 + i * 10} width={60 - i * 5} height="2.2" fill="#f6d8a8" opacity={0.85 - i * 0.08} />
      ))}
      {/* ferry */}
      <g transform="translate(150 418)">
        <path d="M0 10 L46 10 L42 16 L4 16 Z" fill="#0b0d1c" />
        <rect x="12" y="2" width="22" height="8" fill="#0b0d1c" />
        <rect x="26" y="4" width="4" height="3" fill="#ffd27a" />
        <rect x="18" y="-4" width="2" height="6" fill="#0b0d1c" />
      </g>
      <text x="250" y="560" textAnchor="middle" fontSize="44" fill="#f6d8a8" style={BOD} letterSpacing="9">THE LAST FERRY</text>
      <text x="250" y="590" textAnchor="middle" fontSize="14" fontStyle="italic" fill="#f6d8a8" style={BOD}>Everyone on board has a reason to leave.</text>
      <text x="250" y="640" textAnchor="middle" fontSize="9" fill="#f6d8a8" fillOpacity="0.7" style={{ ...ANY, fontVariationSettings: '"wdth" 55' }} letterSpacing="1">
        A FILM BY N. ODONG · WITH A. NAKITENDE · J. MUWANGA · S. ACHIENG · MUSIC BY LOW TIDE CHOIR · A FICTIONAL PICTURE
      </text>
      <text x="250" y="672" textAnchor="middle" style={MONO} fontSize="9" letterSpacing="2" fill="#f6d8a8">IN CINEMAS NEVER · POSTER STUDY</text>
    </Frame>
  );
}

/* 10 · Tension */
function Tension() {
  const letters = "TENSION".split("");
  const pieces = letters.map((ch, i) => {
    const cx = 52 + i * 66;
    const drop = 300 + Math.sin(i * 1.7) * 90;
    const tilt = Math.sin(i * 2.3) * 11;
    return { ch, cx, drop, tilt, strain: i === 3 };
  });
  const sag = (x1: number, y1: number, x2: number, y2: number, s: number) => `M${x1} ${y1} Q ${(x1 + x2) / 2 + s} ${(y1 + y2) / 2} ${x2} ${y2}`;
  return (
    <Frame label="Poster: Tension. The letters of the word hang from strings at different tensions; one ultramarine string carries the most strain.">
      <rect width="500" height="700" fill="#f4f1ea" />
      {pieces.map((p) => {
        const rad = (p.tilt * Math.PI) / 180;
        const lx = p.cx - 22 * Math.cos(rad);
        const ly = p.drop - 22 * Math.sin(rad);
        const rx = p.cx + 22 * Math.cos(rad);
        const ry = p.drop + 22 * Math.sin(rad);
        return (
          <g key={p.cx}>
            <path d={sag(p.cx - 14, 0, lx, ly - 54, p.strain ? 0 : 8)} fill="none" stroke={p.strain ? "#2d2be6" : "#141310"} strokeWidth={p.strain ? 1.6 : 0.8} />
            <path d={sag(p.cx + 14, 0, rx, ry - 54, p.strain ? 0 : -6)} fill="none" stroke="#141310" strokeWidth="0.8" />
            <text x={p.cx} y={p.drop + 18} textAnchor="middle" fontSize="92" fontWeight="900" fill="#141310" style={ANY} transform={`rotate(${p.tilt} ${p.cx} ${p.drop - 20})`}>
              {p.ch}
            </text>
          </g>
        );
      })}
      <line x1="30" y1="560" x2="470" y2="560" stroke="#141310" />
      <text x="30" y="590" fontSize="20" fill="#141310" style={SERIF}>Six evenings on structure, load and design</text>
      <text x="30" y="620" style={MONO} fontSize="10" letterSpacing="2" fill="#141310">TALK SERIES · TUESDAYS 7 PM · FREE ENTRY</text>
      <text x="470" y="672" textAnchor="end" style={MONO} fontSize="8" letterSpacing="2" fill="#2d2be6">STRING 4 · 312 N</text>
    </Frame>
  );
}

/* 11 · Grid Fever */
function GridFever() {
  const C = 8;
  const R = 11;
  const fx = 5;
  const fy = 6;
  return (
    <Frame label="Poster: Grid Fever. A strict 8 by 11 modular grid where one orange cell has a fever that distorts its neighbours.">
      <rect width="500" height="700" fill="#ebe6dc" />
      {range(R).map((r) =>
        range(C).map((c) => {
          const x = 40 + c * 52.5;
          const y = 40 + r * 52.5;
          const d = Math.hypot(c - fx, r - fy);
          const heat = Math.max(0, 1 - d / 4);
          const kind = (c * 3 + r * 5) % 4;
          const cx = x + 22;
          const cy = y + 22;
          if (c === fx && r === fy) return <circle key={`${r}${c}`} cx={cx} cy={cy} r="24" fill="#ff5a1f" />;
          const t = `rotate(${heat * 38} ${cx} ${cy}) translate(${cx} ${cy}) scale(${1 + heat * 0.35}) translate(${-cx} ${-cy})`;
          return (
            <g key={`${r}${c}`} transform={t}>
              {kind === 0 && <circle cx={cx} cy={cy} r="18" fill="#141310" />}
              {kind === 1 && <path d={`M${x} ${y + 44} A44 44 0 0 1 ${x + 44} ${y} L${x + 44} ${y + 44} Z`} fill="#141310" />}
              {kind === 2 && <rect x={x} y={cy - 6} width="44" height="12" fill="#141310" />}
              {kind === 3 && <rect x={x + 8} y={y + 8} width="28" height="28" fill="none" stroke="#141310" strokeWidth="4" />}
            </g>
          );
        }),
      )}
      <text x="40" y="660" style={MONO} fontSize="10" letterSpacing="1.6" fill="#141310">GRID FEVER · ORDER / DISORDER · CELL F7 IS 39.4 °C</text>
    </Frame>
  );
}

/* 12 · Notes on Rain */
function NotesOnRain() {
  const words = "the afternoon storm arrives on time the way a bus never does it drums on tin it fills the gutters it sends the boda riders under the shop awnings it smells of dust first and then of nothing the city stops and listens ".split(" ");
  return (
    <Frame label="Poster: Notes on Rain, an editorial poster. Lines of essay text fall diagonally like rain onto a headline that dissolves where the drops land.">
      <defs>
        <filter id="nr-wet">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.09" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
      </defs>
      <rect width="500" height="700" fill="#dfe5e4" />
      <g transform="rotate(14 250 300)">
        {range(26).map((i) => (
          <text key={i} x={-40 + i * 22} y={-60 + ((i * 53) % 90)} fontSize="8.5" fill={i % 4 ? "#7aa6b2" : "#18323a"} style={SERIF} writingMode="tb" letterSpacing="1">
            {words.slice(i % 20, (i % 20) + 18).join(" ")}
          </text>
        ))}
      </g>
      <rect x="0" y="470" width="500" height="230" fill="#dfe5e4" fillOpacity="0.85" />
      <text x="30" y="520" style={MONO} fontSize="10" letterSpacing="2" fill="#18323a">ISSUE 04 · THE AFTERNOON STORM · ESSAYS</text>
      <g filter="url(#nr-wet)">
        <text x="26" y="610" fontSize="96" fontStyle="italic" fill="#18323a" style={SERIF}>Notes on</text>
        <text x="26" y="680" fontSize="96" fill="#18323a" style={SERIF}>Rain</text>
      </g>
    </Frame>
  );
}

/* 13 · Salt */
function Salt() {
  const iso = (x: number, y: number, z: number) => [250 + (x - z) * 52, 260 + (x + z) * 30 - y * 60] as const;
  const nodes: { x: number; y: number; z: number }[] = [];
  range(3).forEach((x) => range(3).forEach((y) => range(3).forEach((z) => nodes.push({ x, y, z }))));
  const sorted = [...nodes].sort((a, b) => a.x + a.z - a.y - (b.x + b.z - b.y));
  return (
    <Frame label="Poster: Salt, a fictional mineral water. One isometric sodium chloride lattice above the word SALT.">
      <rect width="500" height="700" fill="#f7f7f4" />
      {nodes.map((n) =>
        [
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ].map(([dx, dy, dz], k) => {
          if (n.x + dx > 2 || n.y + dy > 2 || n.z + dz > 2) return null;
          const [x1, y1] = iso(n.x - 1, n.y - 1, n.z - 1);
          const [x2, y2] = iso(n.x + dx - 1, n.y + dy - 1, n.z + dz - 1);
          return <line key={`${n.x}${n.y}${n.z}${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1b2a33" strokeWidth="0.8" />;
        }),
      )}
      {sorted.map((n) => {
        const [x, y] = iso(n.x - 1, n.y - 1, n.z - 1);
        const na = (n.x + n.y + n.z) % 2 === 0;
        return <circle key={`${n.x}${n.y}${n.z}`} cx={x} cy={y} r={na ? 7 : 12} fill={na ? "#1b2a33" : "#bfd4dc"} stroke="#1b2a33" strokeWidth="1" />;
      })}
      <text x="250" y="560" textAnchor="middle" fontSize="54" fontWeight="300" letterSpacing="30" fill="#1b2a33" style={INTER}>SALT</text>
      <text x="250" y="596" textAnchor="middle" fontSize="13" fill="#1b2a33" style={INTER}>Mineral water from the Katwe salt plains. Taste the lattice.</text>
      <text x="250" y="664" textAnchor="middle" style={MONO} fontSize="9" letterSpacing="2" fill="#1b2a33">500 ML · UGX 2,500 · FICTIONAL PRODUCT</text>
    </Frame>
  );
}

/* 14 · Orbit Market 2081 */
function OrbitMarket() {
  const rings = [60, 100, 140, 180];
  const stalls = [
    { r: 0, a: 0.6, n: "SPICE" },
    { r: 1, a: 2.2, n: "SEEDS" },
    { r: 1, a: 4.4, n: "FABRIC" },
    { r: 2, a: 1.3, n: "REPAIR" },
    { r: 2, a: 3.6, n: "RADIO" },
    { r: 3, a: 0.2, n: "WATER" },
    { r: 3, a: 2.9, n: "BOOKS" },
    { r: 3, a: 5.1, n: "FOOD" },
  ];
  const pos = (r: number, a: number) => [250 + Math.cos(a) * rings[r], 300 + Math.sin(a) * rings[r] * 0.42] as const;
  return (
    <Frame label="Poster: Orbit Market 2081, a fictional night market in orbit. The market map is an orbital diagram with stalls on rings and a transfer orbit to the gate.">
      <rect width="500" height="700" fill="#0b0d1a" />
      {range(60).map((i) => (
        <circle key={i} cx={(i * 97) % 500} cy={(i * 61) % 700} r={i % 7 ? 0.6 : 1.2} fill="#ffffff" opacity="0.5" />
      ))}
      <g transform="rotate(-14 250 300)">
        {rings.map((r, i) => (
          <ellipse key={r} cx="250" cy="300" rx={r} ry={r * 0.42} fill="none" stroke={i === 2 ? "#8f7cff" : "#8f7cff"} strokeOpacity={0.35 + i * 0.12} strokeWidth="1" />
        ))}
        <path d={`M${250 + 60} 300 A 120 ${120 * 0.42} 0 0 1 ${250 - 180} 300`} fill="none" stroke="#c9ff4d" strokeWidth="1.4" strokeDasharray="5 4" />
        <circle cx="250" cy="300" r="16" fill="#c9ff4d" />
        {stalls.map((s) => {
          const [x, y] = pos(s.r, s.a);
          return (
            <g key={s.n}>
              <circle cx={x} cy={y} r="4.5" fill="#c9ff4d" />
              <text x={x + 8} y={y - 6} style={MONO} fontSize="8" fill="#e8e6ff">{s.n}</text>
            </g>
          );
        })}
      </g>
      <text x="30" y="70" fontSize="48" fontWeight="800" fill="#e8e6ff" style={{ ...ANY, fontVariationSettings: '"wdth" 150' }}>ORBIT</text>
      <text x="30" y="112" fontSize="48" fontWeight="200" fill="#c9ff4d" style={{ ...ANY, fontVariationSettings: '"wdth" 150' }}>MARKET 2081</text>
      {[
        ["DOCK A", "SPICE · SEEDS", "T+00:40"],
        ["DOCK B", "REPAIR · RADIO", "T+01:15"],
        ["DOCK C", "WATER · FOOD", "T+02:05"],
      ].map((row, i) => (
        <g key={row[0]}>
          {row.map((c, k) => (
            <text key={c} x={30 + [0, 90, 360][k]} y={560 + i * 24} style={MONO} fontSize="11" fill={k === 2 ? "#c9ff4d" : "#e8e6ff"}>{c}</text>
          ))}
          <line x1="30" y1={568 + i * 24} x2="470" y2={568 + i * 24} stroke="#8f7cff" strokeOpacity="0.3" />
        </g>
      ))}
      <text x="30" y="672" style={MONO} fontSize="8" letterSpacing="2" fill="#e8e6ff" fillOpacity="0.6">FOLLOW THE GREEN TRANSFER ARC TO THE GATE · FICTIONAL</text>
    </Frame>
  );
}

/* 15 · Taxi Park Dream */
function TaxiParkDream() {
  const bus = (x: number, y: number, s: number, c: string) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="4" y="6" width="120" height="50" rx="20" fill="#0d1b2a" opacity="0.25" />
      <rect width="120" height="50" rx="20" fill={c} />
      {range(5).map((i) => (
        <rect key={i} x={14 + i * 20} y="10" width="14" height="14" rx="4" fill="#2364aa" opacity="0.55" />
      ))}
      {range(15).map((i) => (
        <rect key={i} x={8 + i * 7} y={30 + (i % 2) * 3} width="7" height="3" fill="#2364aa" />
      ))}
      <circle cx="28" cy="52" r="7" fill="#0d1b2a" />
      <circle cx="94" cy="52" r="7" fill="#0d1b2a" />
    </g>
  );
  return (
    <Frame label="Poster: Taxi Park Dream, a surreal cut-paper collage. Minibuses float like clouds over a horizon of raised hands, under a moon that is also a headlight.">
      <defs>
        <filter id="tp-paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </defs>
      <rect width="500" height="700" fill="#2364aa" />
      <path d="M0 0 H500 V180 Q380 200 250 186 T0 196 Z" fill="#1a4f88" filter="url(#tp-paper)" />
      <circle cx="380" cy="120" r="46" fill="#f0c64a" />
      <circle cx="380" cy="120" r="60" fill="none" stroke="#f0c64a" strokeOpacity="0.4" strokeWidth="10" />
      {bus(40, 160, 1, "#f6efe2")}
      {bus(250, 250, 0.8, "#f6efe2")}
      {bus(90, 330, 0.65, "#f0c64a")}
      {bus(300, 395, 0.5, "#f6efe2")}
      {/* horizon of raised hands */}
      <path d="M0 560 H500 V700 H0 Z" fill="#f0c64a" filter="url(#tp-paper)" />
      {range(6).map((i) => (
        <g key={i} transform={`translate(${44 + i * 82} 600) rotate(${(i % 3) * 7 - 7}) scale(${0.9 + (i % 2) * 0.18})`}>
          <rect x="-11" y="-40" width="22" height="60" fill="#f6efe2" stroke="#0d1b2a" strokeWidth="1.6" />
          <rect x="-17" y="-72" width="34" height="38" rx="10" fill="#f6efe2" stroke="#0d1b2a" strokeWidth="1.6" />
          {[-13, -4.5, 4, 12.5].map((fx, k) => (
            <rect key={k} x={fx - 3.5} y={-96 + Math.abs(k - 1.5) * 5} width="7.5" height={30 - Math.abs(k - 1.5) * 4} rx="3.7" fill="#f6efe2" stroke="#0d1b2a" strokeWidth="1.4" />
          ))}
          <rect x="-26" y="-62" width="8" height="22" rx="4" transform="rotate(-28 -22 -50)" fill="#f6efe2" stroke="#0d1b2a" strokeWidth="1.4" />
        </g>
      ))}
      <g transform="rotate(-3 250 620)">
        <rect x="40" y="590" width="420" height="64" fill="#f6efe2" filter="url(#tp-paper)" />
        <text x="250" y="630" textAnchor="middle" fontSize="28" fontStyle="italic" fill="#0d1b2a" style={SERIF}>The City Asleep</text>
        <text x="250" y="647" textAnchor="middle" style={MONO} fontSize="8" letterSpacing="2" fill="#0d1b2a">A LITERATURE FESTIVAL THAT NEVER HAPPENED</text>
      </g>
    </Frame>
  );
}

export const POSTER_ART: Record<string, () => React.ReactElement> = {
  "lakeside-bass-assembly": LakesideBass,
  "boda-grand-prix": BodaGP,
  "equatorial-noon": EquatorialNoon,
  "soft-armour": SoftArmour,
  "the-last-ferry": LastFerry,
  tension: Tension,
  "grid-fever": GridFever,
  "notes-on-rain": NotesOnRain,
  salt: Salt,
  "orbit-market-2081": OrbitMarket,
  "taxi-park-dream": TaxiParkDream,
};
