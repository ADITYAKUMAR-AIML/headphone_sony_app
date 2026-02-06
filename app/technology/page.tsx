import { Metadata } from "next";
import Navbar from "../components/Navbar";
import DriverExplosionSection from "../components/DriverExplosionSection";
import SustainableInnovationSection from "../components/SustainableInnovationSection";

export const metadata: Metadata = {
    title: "Technology | Sony WH-1000XM6",
    description: "Explore the engineering inside the WH-1000XM6 30mm driver unit.",
};

export default function TechnologyPage() {
    return (
        <main className="relative bg-sony-black min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-8">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 max-w-4xl leading-tight">
                    Inside the <br />
                    <span className="bg-gradient-to-r from-white to-sony-cyan bg-clip-text text-transparent">
                        30mm Driver
                    </span>
                </h1>
                <p className="text-xl text-white/60 max-w-xl mb-12">
                    Scroll to deconstruct the acoustic heart of WH-1000XM6 and discover the engineering that delivers legendary sound.
                </p>
                <div className="flex flex-col items-center gap-2 text-white/40">
                    <span className="text-sm tracking-widest uppercase">Scroll to explore</span>
                    <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
                        <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Driver Explosion Section */}
            <DriverExplosionSection />

            {/* Sustainable Innovation Section */}
            <SustainableInnovationSection />

            {/* Closing Section */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-8 bg-sony-black">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    Precision in Every Detail
                </h2>
                <p className="text-xl text-white/60 max-w-xl mb-10">
                    Every component is designed, tested, and refined to deliver the ultimate listening experience.
                </p>
                <a
                    href="/"
                    className="px-8 py-4 bg-white text-black font-bold rounded-full text-lg hover:bg-sony-cyan hover:text-white transition-all duration-300"
                >
                    Back to Overview
                </a>
            </section>

            {/* Footer */}
            <footer className="py-12 text-center text-white/20 text-sm border-t border-white/5">
                <p>Sony WH-1000XM6 Technology Page. Design Concept.</p>
            </footer>
        </main>
    );
}
