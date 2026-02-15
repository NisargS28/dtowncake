import { Section } from "@/components/ui/Section";
import { ShoppingBag, Award, Truck } from "lucide-react";

const features = [
    {
        icon: ShoppingBag,
        title: "Local Ingredients",
        description: "Sourced from local farms for peak freshness and sustainability in every batch we bake.",
        color: "text-primary",
        bg: "bg-pink-100"
    },
    {
        icon: Award,
        title: "Artisan Crafted",
        description: "Every cake is a unique masterpiece, hand-decorated with obsessive attention to detail.",
        color: "text-primary", // Adjust if icon color matches screenshot differently
        bg: "bg-pink-100"
    },
    {
        icon: Truck,
        title: "Safe Delivery",
        description: "Carefully packaged and delivered in climate-controlled vans to ensure perfect arrival.",
        color: "text-primary",
        bg: "bg-pink-100"
    }
];

export function Features() {
    return (
        <Section className="bg-[#FAF7F7]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 ${feature.bg} rounded-lg flex items-center justify-center mb-6`}>
                            <feature.icon className={`w-6 h-6 ${feature.color}`} />
                        </div>
                        <h3 className="font-bold text-lg text-textMain mb-3">{feature.title}</h3>
                        <p className="text-textMuted text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </Section>
    );
}
