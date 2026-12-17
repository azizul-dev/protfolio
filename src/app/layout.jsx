import { Syne, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animation/SmoothScroll";
import CustomCursor from "@/components/animation/CustomCursor";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Azizul Islam | Full Stack Developer",
  description: "Full Stack Developer in Dhaka building web platforms and mobile apps with React, Next.js, TypeScript, Node.js, MongoDB, PostgreSQL and React Native.",
};

import { ThemeProvider } from "@/components/ThemeProvider";
import ClickBurst from "@/components/animation/ClickBurst";
import ScrollToTop from "@/components/animation/ScrollToTop";
import FloatingDot from "@/components/animation/FloatingDot";
import ScrollProgress from "@/components/animation/ScrollProgress";
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body 
        className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased selection:bg-primary selection:text-on-primary`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          <Toaster position="bottom-right" />
          <SmoothScroll>
            <CustomCursor />
            <ClickBurst />
            <ScrollToTop />
            <FloatingDot />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
