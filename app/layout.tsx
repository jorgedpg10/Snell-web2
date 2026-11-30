import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Manrope } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-chakra",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "desarrollo de software a la medida",
    "desarrollo de software Guayaquil",
    "empresa de software Ecuador",
    "desarrollo de apps iOS",
    "desarrollo de apps Android",
    "aplicaciones web",
    "apps móviles Ecuador",
    "Scrum",
    "CI/CD",
    "pruebas automatizadas",
    "transformación digital",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    title: `${site.name} — ${site.tagline}`,
    description: "Desarrollo de software a la medida en Guayaquil, Ecuador. Apps iOS, Android y Web.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: "Desarrollo de software a la medida en Guayaquil, Ecuador. Apps iOS, Android y Web.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "technology",
  // Cuando verifiques el sitio en Google Search Console / Bing, pega aquí los códigos:
  // verification: { google: "XXXX", other: { "msvalidate.01": "XXXX" } },
};

export const viewport: Viewport = {
  themeColor: "#353535",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-EC" className={`${chakra.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
