import localFont from "next/font/local";

/** Pavilion faces, self-hosted (Fontsource builds, SIL OFL). */
export const anybody = localFont({
  src: [{ path: "./anybody-latin-standard-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-anybody",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  fallback: ["Arial Narrow", "system-ui", "sans-serif"],
});

export const newsreader = localFont({
  src: [
    { path: "./newsreader-latin-standard-normal.woff2", style: "normal", weight: "200 800" },
    { path: "./newsreader-latin-standard-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const plexMono = localFont({
  src: [
    { path: "./ibm-plex-mono-latin-400-normal.woff2", style: "normal", weight: "400" },
    { path: "./ibm-plex-mono-latin-500-normal.woff2", style: "normal", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

/** Studio: the site's clean sans (headings and body). */
export const interSans = localFont({
  src: [{ path: "./inter-tight-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-inter-tight",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});
