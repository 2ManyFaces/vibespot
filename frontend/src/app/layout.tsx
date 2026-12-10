import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { AuthProvider } from "@/context/AuthContext";
import { Providers } from "./providers";
import { Plus_Jakarta_Sans, Figtree } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: "VibeSpot | Find your vibe in Dhaka",
  description: "Community-powered place and event discovery platform serving Dhaka's urban population.",
};

export const viewport: Viewport = {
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
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} overflow-x-clip`}>
      <head />
      <body className="antialiased min-h-screen flex flex-col overflow-x-clip" suppressHydrationWarning>
        <Script id="theme-init" strategy="beforeInteractive">{`try {
                const theme = localStorage.getItem('vibespot-theme') || 'dark';
                document.documentElement.classList.add(theme);
              } catch (e) {}`}</Script>
        <AuthProvider>
          <Providers>
            <Navbar />
            <main className="flex-1 relative z-0 w-full min-w-0">{children}</main>
            <Footer />
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}

