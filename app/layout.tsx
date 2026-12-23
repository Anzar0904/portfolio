import type React from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl, profileDescription } from "@/lib/site";
import StructuredData from "@/components/structured-data";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ErrorBoundary } from "@/components/error-boundary";

const geistSans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  display: "swap",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  display: "swap",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohammad Anzar Akhtar",
  alternates: { canonical: siteUrl },
  description: profileDescription,
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Full-Stack Developer",
    "PyTorch",
    "FastAPI",
    "VeriPay",
    "Pulso",
    "AIOS",
    "IoMT",
    "Next.js 15",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Flask",
    "Attention U-Net",
    "Deep Learning",
    "Infosys",
    "IILM University",
    "Mohammad Anzar Akhtar",
    "Anzar Akhtar",
    "Portfolio",
    "Minimalist Portfolio",
    "Developer Portfolio",
  ],
  authors: [{ name: "Mohammad Anzar Akhtar" }],
  creator: "Mohammad Anzar Akhtar",
  publisher: "Mohammad Anzar Akhtar",
  generator: "Next.js",
  applicationName: "Mohammad Anzar Akhtar Portfolio",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohammad Anzar Akhtar Portfolio",
    title: "Mohammad Anzar Akhtar",
    description: profileDescription,
    images: [
      {
        url: "/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Mohammad Anzar Akhtar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Anzar Akhtar",
    description: profileDescription,
    images: ["/social-preview.jpg"],
  },
  icons: {
    icon: [{ url: "/icon-32.png", sizes: "32x32", type: "image/png" }],
    shortcut: "/icon-32.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "technology",
  classification: "Portfolio Website",
  other: {
    "contact:email": "anzar0904@gmail.com",
    "contact:phone_number": "+91-6393268624",
    "contact:country_name": "India",
    "contact:locality": "Lucknow",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-dvh bg-grid text-foreground">
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <MotionProvider>
              <StructuredData />
              <a href="#main-content" className="skip-link">Skip to content</a>
              <div className="min-h-dvh">{children}</div>
            </MotionProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
