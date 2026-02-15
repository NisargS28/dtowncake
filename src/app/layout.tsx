import type { Metadata } from "next";
import { Inter, Playfair_Display, Vidaloka } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const vidaloka = Vidaloka({ weight: "400", subsets: ["latin"], variable: "--font-vidaloka" });

export const metadata: Metadata = {
    title: "D Town Cakes - Handcrafted Joy in Every Slice",
    description: "D Town's finest custom cakes made with local ingredients.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${playfair.variable} ${vidaloka.variable} font-sans bg-[#FDF6F6] text-[#1A1A1A]`}>
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
