import type { Metadata, Viewport } from "next";
import { anybody, interSans, newsreader, plexMono as plex } from "@/fonts/pavilion";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
import { Wayfinding } from "@/components/nav/Wayfinding";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.title} · ${site.designer}`, template: `%s · ${site.title}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", siteName: site.title },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#ededed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anybody.variable} ${newsreader.variable} ${plex.variable} ${interSans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <TransitionProvider>
            <Wayfinding />
            <main id="main">{children}</main>
          </TransitionProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
