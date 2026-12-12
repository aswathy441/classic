import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Classic Furnishing | Curtains, Blinds, Flooring & Custom Furnishing in Thrissur",
  description:
    "Curtains, blinds, flooring and customised furnishing solutions for every space. Design, stitching and professional installation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
