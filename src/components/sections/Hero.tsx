import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-8 z-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-pink-100 text-[#F08E8E] text-[10px] font-bold tracking-wider uppercase">
                            Artisan Bakery
                        </span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-textMain leading-[1.1]">
                            Handcrafted <br />
                            <span className="text-primary italic">Joy</span> in Every <br />
                            Slice
                        </h1>
                        <p className="text-textMuted text-lg leading-relaxed max-w-md">
                            D Town's finest custom cakes made with local ingredients and bespoke designs. Experience handcrafted excellence in every single bite.
                        </p>
                        <div className="flex gap-4">
                            <Button size="lg" className="rounded-xl shadow-lg shadow-pink-200">
                                Order Now <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                            <Button variant="secondary" size="lg" className="rounded-xl">
                                View Gallery
                            </Button>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="relative h-[400px] md:h-[600px] w-full">
                        {/* Abstract Background Shape */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/40 rounded-full blur-3xl z-0" />

                        <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
                            {/* Placeholder for Cake Image - using a colored div for now until we have assets, or next/image if user provides URL */}
                            {/* In a real scenario I would use a placeholder image service or local asset */}
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center relative">
                                <Image
                                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2589&auto=format&fit=crop"
                                    alt="Delicious Chocolate Cake with Berries"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#fce7e7] -z-10" />
        </section>
    );
}
