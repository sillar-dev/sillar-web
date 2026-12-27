import type { Metadata, Viewport } from "next";
import { Alegreya_Sans } from "next/font/google";
import type { Copy } from "../content/copy";
import "./site.css";

// Downloaded at build time and served from here: the visitor's browser never talks to Google.
const font = Alegreya_Sans({ subsets: ["latin"], weight: ["400", "700", "800"], display: "swap", fallback: ["Segoe UI", "system-ui", "sans-serif"] });

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#86c5ee" }, { media: "(prefers-color-scheme: dark)", color: "#0e2440" }] };

export function metadataFor(copy: Copy): Metadata {
  const url = copy.lang === "en" ? "/" : "/es";
  return {
    metadataBase: new URL("https://sillar.dev"),
    title: copy.title,
    description: copy.description,
    alternates: { canonical: url, languages: { en: "/", es: "/es", "x-default": "/" } },
    openGraph: { type: "website", siteName: "Sillar", title: copy.title, description: copy.description, url, locale: copy.lang === "en" ? "en_US" : "es_ES", images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}

export function Shell({ copy, children }: { copy: Copy; children: React.ReactNode }) {
  return <html lang={copy.lang} className={font.className}><body>{children}</body></html>;
}
