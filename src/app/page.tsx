import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Features } from "@/components/sections/Features";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#FDF6F6]">
            <Hero />
            <Showcase />
            <Features />
        </main>
    );
}
