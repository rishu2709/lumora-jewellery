import {
  Cormorant_Garamond,
  Geist_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LUMORA — Modern Jewellery Studio",
  description:
    "Discover timeless 18K gold and diamond jewellery crafted to celebrate your individuality at LUMORA Modern Jewellery Studio.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-[#B7F000] selection:text-[#111111] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
