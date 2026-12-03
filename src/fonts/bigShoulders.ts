import localFont from "next/font/local";

export const bigShoulders = localFont({
  src: [{ path: "./big-shoulders-display-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  display: "swap",
  preload: false, // only the world that uses it loads it
  fallback: ["system-ui", "sans-serif"],
});
