import Link from "next/link";
import { Facebook, Instagram, Twitter, Heart, Share2 } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                                <span className="text-primary font-bold text-xs">DT</span>
                            </div>
                            <span className="font-serif font-bold text-xl tracking-tight text-textMain">
                                D Town Cakes
                            </span>
                        </Link>
                        <p className="text-sm text-textMuted leading-relaxed max-w-xs">
                            Crafting unforgettable moments through the art of baking. Your neighborhood source for boutique cakes and custom designs.
                        </p>
                        <div className="flex items-center gap-4">
                            <button className="p-2 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                                <Share2 className="w-4 h-4 text-textMain" />
                            </button>
                            <button className="p-2 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                                <Heart className="w-4 h-4 text-textMain" />
                            </button>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="font-bold text-textMain mb-6">Explore</h3>
                        <ul className="space-y-4">
                            {["Menu", "Wedding Cakes", "Birthday Specials", "Custom Design"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-sm text-textMuted hover:text-primary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="font-bold text-textMain mb-6">Information</h3>
                        <ul className="space-y-4">
                            {["Our Story", "Shipping Policy", "Care Instructions", "FAQs"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-sm text-textMuted hover:text-primary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-bold text-textMain mb-6">Newsletter</h3>
                        <p className="text-sm text-textMuted mb-4">
                            Subscribe for sweet updates and exclusive offers.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="flex-1 px-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-primary transition-colors"
                            />
                            <button
                                type="submit"
                                className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-textMuted">
                        © 2024 D Town Cakes. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <Link href="#" className="text-xs text-textMuted hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-xs text-textMuted hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
