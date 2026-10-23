import type { Metadata, Viewport } from "next";
import { Bodoni_Moda } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

// Bodoni is the typeface of the Umah Shakti wordmark; it carries the whole site.
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Umah Shakti is a yoga shala in a Balinese family compound in Sanur, Bali. Drop-in classes, retreats, private sessions and a Yoga Alliance RYS 200 teacher training.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yogaumahshakti.com"),
  title: "Umah Shakti Yoga — Yoga Shala in Sanur, Bali",
  description,
  keywords: [
    "yoga sanur",
    "yoga bali",
    "umah shakti yoga",
    "yoga teacher training bali",
    "private yoga bali",
    "anti gravity yoga sanur",
  ],
  openGraph: {
    title: "Umah Shakti Yoga",
    description,
    siteName: "Umah Shakti Yoga",
    type: "website",
    images: ["/images/beginner-yoga-sanur.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/mandala.svg" },
};

export const viewport: Viewport = {
  themeColor: "#caa629",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bodoni.variable}>
      <body>{children}</body>
    </html>
  );
}
