import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stark Industries, Mark LXXXV",
  description:
    "Arc reactor online. J.A.R.V.I.S. standing by. Scroll to engage the Mark LXXXV.",
  metadataBase: new URL("https://iron-man-estevam.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Iron Man",
    url: "/",
    title: "Stark Industries, Mark LXXXV",
    description: "Animação por rolagem da armadura Mark LXXXV. Trabalho de fã, sem uso comercial.",
    images: ["/frames/frame_0169.jpg"],
  },
  twitter: { card: "summary_large_image", images: ["/frames/frame_0169.jpg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-background text-foreground grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "CreativeWork", "name": "Iron Man, Mark LXXXV", "url": "https://iron-man-estevam.vercel.app", "description": "Animação por rolagem. Trabalho de fã, sem uso comercial.", "inLanguage": "pt-BR", "author": {"@type": "Person", "name": "Estevam Souza", "url": "https://www.estevamsouza.com.br"}}) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        {/* Chat de atendimento: vem do serviço central (portal-sistemas/chat). */}
        <script src="https://sistemas.estevamsouza.com.br/chat/ironman.js" async />
      </body>
    </html>
  );
}
