import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Prajwalan 2K27 | Flagship National Level Hackathon",
  description: "Join Prajwalan 2K27, the premier national-level hackathon organized by ACE (Association of Computer Engineers), SRKR Engineering College. Build, innovate, and win prizes from Feb 19-20, 2027.",
  keywords: [
    "Prajwalan 2K27",
    "Prajwalan Hackathon",
    "SRKR Engineering College",
    "ACE Hackathon",
    "National Level Hackathon",
    "Indian Hackathons 2027",
    "Software Hackathon",
    "Gen-Z Hackathon",
    "Devfolio Hackathon"
  ],
  authors: [{ name: "ACE SRKREC" }],
  openGraph: {
    title: "Prajwalan 2K27 | National Level Hackathon",
    description: "Build the future at Prajwalan 2K27, SRKR Engineering College. Massive prizes, internships, and networking opportunities. Feb 19-20, 2027.",
    url: "https://prajwalan-2k27.tech",
    siteName: "Prajwalan 2K27",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prajwalan 2K27 — National Level Hackathon at SRKR Engineering College",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prajwalan 2K27 | National Level Hackathon",
    description: "Flagship national-level hackathon organized by ACE, SRKR Engineering College. Build, collaborate, and conquer. Feb 19-20, 2027.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://prajwalan-2k27.tech",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans selection:bg-accent-cyan selection:text-primary-dark">
        {/* Ambient background glowing orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] rounded-full aurora-blur-1 animate-pulse-glow" style={{ animationDuration: "12s", willChange: "transform" }} />
          <div className="absolute top-[40%] right-[10%] w-[45vw] h-[45vw] rounded-full aurora-blur-2 animate-pulse-glow" style={{ animationDuration: "18s", willChange: "transform" }} />
          <div className="absolute bottom-[10%] left-[5%] w-[40vw] h-[40vw] rounded-full aurora-blur-3 animate-pulse-glow" style={{ animationDuration: "15s", willChange: "transform" }} />
          <div className="noise-bg" />
        </div>
        
        {/* Main Content Layout */}
        <div className="relative z-10 flex-grow">
          {children}
        </div>
      </body>
    </html>
  );
}
