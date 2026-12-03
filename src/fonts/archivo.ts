import localFont from "next/font/local";

export const archivo = localFont({
  src: [{ path: "./archivo-latin-standard-normal.woff2", style: "normal", weight: "100 900" }, { path: "./archivo-latin-standard-italic.woff2", style: "italic", weight: "100 900" }],
  display: "swap",
  preload: false, // only the world that uses it loads it
  fallback: ["system-ui", "sans-serif"],
});
