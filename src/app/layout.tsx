import type { Metadata } from "next";
import { Inter, Space_Grotesk, DM_Serif_Display, Anton } from "next/font/google";
import { FashionixIntro } from "@/components/fashionix-intro";
import { AuthProvider } from "@/components/auth-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fashionix - AI-Powered Gen-Z Fashion Platform",
  description: "Discover pieces that match your style, your vibe, and your moment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${dmSerifDisplay.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AuthProvider>
          <FashionixIntro />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
