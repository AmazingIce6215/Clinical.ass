import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Atkinson_Hyperlegible_Next, Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/context/auth-context";
import { OfflineSupport } from "@/components/offline-support";
import "./globals.css";

const reading = Source_Serif_4({ subsets: ["latin"], variable: "--font-reading", display: "swap" });
// Designed for legibility: easy to read at the end of a long shift.
const ui = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://clinicalass.vercel.app"),
  title: {
    default: "Orizon — ERPM practice questions for medical students",
    template: "%s | Orizon",
  },
  description:
    "The free study and ward companion for medical students and ERPM candidates: a cited library, an ERPM question bank, a rounds companion with an AI that shows its sources, OSCE practice and 100+ calculators.",
  manifest: "/manifest.json",
  applicationName: "Orizon",
  category: "education",
  openGraph: {
    type: "website",
    siteName: "Orizon",
    title: "Orizon — Clinical tools for medical students",
    description:
      "Structure patient findings, review clinical images, prepare case reports, and strengthen clinical reasoning in one focused workspace.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Orizon clinical tools for medical students" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orizon — Clinical tools for medical students",
    description: "Clinical reasoning, image diagnosis, case reporting, and focused learning tools for medical students.",
    images: ["/opengraph-image"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Orizon",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1614" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${reading.variable} ${ui.variable} h-full antialiased`}
    >
      <body className={`${GeistSans.className} min-h-dvh bg-background text-foreground`}>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <OfflineSupport />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
