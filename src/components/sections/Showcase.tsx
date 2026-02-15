import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";

const cakes = [
    {
        id: 1,
        name: "Velvet Raspberry",

        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop",
        borderColor: "border-[#AEE1D6]" // Mint Green
    },
    {
        id: 2,
        name: "Classic Vanilla Bean",

        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2565&auto=format&fit=crop",
        borderColor: "border-[#AEE1D6]"
    },
    {
        id: 3,
        name: "Mint Chocolate Dream",

        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2589&auto=format&fit=crop",
        borderColor: "border-[#AEE1D6]"
    },
    {
        id: 4,
        name: "Lemon Zest Delight",

        image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=2670&auto=format&fit=crop",
        borderColor: "border-[#AEE1D6]"
    }
];

export function Showcase() {
    return (
        <Section className="bg-white">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-textMain mb-2">Our Cake Showcase</h2>
                    <p className="text-textMuted">Explore our signature seasonal collection</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-3 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                        <ChevronLeft className="w-4 h-4 text-textMain" />
                    </button>
                    <button className="p-3 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                        <ChevronRight className="w-4 h-4 text-textMain" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cakes.map((cake) => (
                    <div key={cake.id} className="group cursor-pointer">
                        <div className={`relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 border-b-4 ${cake.borderColor} shadow-sm group-hover:shadow-md transition-shadow`}>
                            <Image
                                src={cake.image}
                                alt={cake.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="flex justify-between items-center p-2">
                            <div>
                                <h3 className="font-bold text-textMain mb-1">{cake.name}</h3>

                            </div>
                            <button className="p-2 rounded-full bg-pink-50 text-primary hover:bg-primary hover:text-white transition-colors">
                                <ShoppingCart className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
