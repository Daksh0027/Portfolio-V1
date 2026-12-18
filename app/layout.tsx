import type { Metadata } from "next";
import "@fontsource-variable/inter/standard.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Daksh Shastri — Frontend Developer & Competitive Programmer",
  description: "Frontend developer and competitive programmer building load-bearing web systems in Delhi.",
  openGraph: {
    title: "Daksh Shastri — Frontend Developer",
    description: "Frontend developer and competitive programmer building load-bearing web systems in Delhi.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daksh Shastri — Frontend Developer",
    description: "Frontend developer and competitive programmer building load-bearing web systems in Delhi.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-[100dvh] bg-black text-white antialiased selection:bg-[#fc7814] selection:text-white">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
