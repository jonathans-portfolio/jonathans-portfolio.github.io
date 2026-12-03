import localFont from "next/font/local";

export const bricolage = localFont({
  src: [{ path: "./bricolage-grotesque-latin-standard-normal.woff2", style: "normal", weight: "200 800" }],
  display: "swap",
  preload: false, // only the world that uses it loads it
  fallback: ["system-ui", "sans-serif"],
});
