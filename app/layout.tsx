import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "NGOLA CODE — Desenvolvimento Web em Angola",
    template: "%s | NGOLA CODE",
  },
  description:
    "NGOLA CODE é uma empresa de desenvolvimento web especializada em websites institucionais, landing pages, lojas virtuais e sistemas web sob medida.",
  keywords: [
    "desenvolvimento web Angola",
    "websites Luanda",
    "lojas virtuais Angola",
    "sistemas web",
    "landing pages",
    "NGOLA CODE",
  ],
  openGraph: {
    title: "NGOLA CODE — Desenvolvimento Web em Angola",
    description:
      "Websites, lojas virtuais e sistemas web construídos com tecnologia moderna e design cuidado.",
    locale: "pt_AO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
