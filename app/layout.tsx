import Navbar from "@/components/Navbar";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "David Quinn Group | Luxury Real Estate",
  description:
    "Luxury real estate advisory in Boulder, Colorado. Strategic representation with three decades of construction expertise.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#111111] text-[#F5F3EE] font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}