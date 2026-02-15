"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-3"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/logo_new.png"
                        alt="D Town Cakes Logo"
                        width={80}
                        height={80}
                        className="object-contain rounded-full"
                        priority
                    />
                    <span className="font-[family-name:var(--font-vidaloka)] text-lg tracking-widest text-textMain uppercase">
                        D Town Cakes
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {["Menu", "Custom Orders", "About", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            className="text-sm font-medium text-textMain hover:text-primary transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ShoppingBag className="w-5 h-5 text-textMain" />
                        <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                            2
                        </span>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <div className="w-5 h-5 border border-textMain rounded-sm" />
                    </button>
                </div>
            </div>
        </header>
    );
}
