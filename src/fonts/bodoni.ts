import localFont from "next/font/local";

export const bodoni = localFont({
  src: [{ path: "./bodoni-moda-latin-standard-normal.woff2", style: "normal", weight: "400 900" }, { path: "./bodoni-moda-latin-standard-italic.woff2", style: "italic", weight: "400 900" }],
  display: "swap",
  preload: false, // only the world that uses it loads it
  fallback: ["system-ui", "sans-serif"],
});
