/**
 * Everything personal lives here. Edit this file to make the portfolio yours.
 * Social links point at each platform until real handles are added (see README).
 */
export const site = {
  designer: "Jonathan",
  title: "Jonathan — Portfolio",
  tagline: "Multidisciplinary designer. I make stuff you stop scrolling for.",
  description:
    "The portfolio of Jonathan, a graphic and motion designer: posters, campaigns, motion graphics and brand identity. 28 self-initiated projects, every image made in code.",
  email: "jonathanssewagudde@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jonathans-portfolio.github.io",
  socials: [
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/jonathanssewagudde" },
  ],
} as const;
