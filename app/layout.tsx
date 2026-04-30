import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Playfair_Display, EB_Garamond, Lora } from "next/font/google";
import "./globals.css";
import { TRPCReactProvider } from "@/lib/trpc/client";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-instrument",
  weight: "400",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-playfair",
  subsets: ["latin"],
});

const garamond = EB_Garamond({
  variable: "--font-serif-garamond",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-serif-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Whisper",
  description: "Share your heartfelt messages in a beautiful, private way.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${instrumentSerif.variable} ${playfair.variable} ${garamond.variable} ${lora.variable} antialiased aura-bg min-h-screen theme-classic`}
      >
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </body>
    </html>
  );
}
