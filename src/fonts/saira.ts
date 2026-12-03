import localFont from "next/font/local";

export const saira = localFont({
  src: [{ path: "./saira-latin-standard-normal.woff2", style: "normal", weight: "100 900" }],
  display: "swap",
  preload: false, // only the world that uses it loads it
  fallback: ["system-ui", "sans-serif"],
});
