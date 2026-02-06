"use client";

import { motion } from "framer-motion";

function Section({
    children,
    className = "",
    align = "center",
}: {
    children: React.ReactNode;
    className?: string;
    align?: "left" | "center" | "right";
}) {
    const alignClasses = {
        left: "items-start text-left",
        center: "items-center text-center",
        right: "items-end text-right",
    };

    return (
        <motion.div
            className={`h-screen flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto pointer-events-auto ${alignClasses[align]} ${className}`}
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, margin: "-20%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}

export default function TextOverlays() {
    return (
        <div className="absolute inset-0 z-10 flex flex-col justify-between pb-[20vh]">
            {/* 0-15% Hero */}
            <div className="h-[90vh] flex items-center justify-center">
                <Section align="center">
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                        Sony WH-1000XM6
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-white/80 font-light tracking-wide mb-8">
                        Silence, perfected.
                    </h2>
                    <p className="text-lg text-white/50 max-w-xl">
                        Flagship wireless noise cancelling, re‑engineered for a world that never stops.
                    </p>
                </Section>
            </div>

            {/* 15-40% Engineering Reveal - Left Aligned */}
            {/* Spacer to push it down? We can just use standard flow in a tall div. 
          The parent is absolute over 600vh. We need to position these roughly where the animation happens.
          Total height ~600vh.
          Hero: 0-15% -> ~0-90vh
          Eng: 15-40% -> ~90vh - 240vh
      */}

            <div className="h-[150vh] flex items-center">
                <Section align="left">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                        Precision-engineered <br /> for silence.
                    </h3>
                    <p className="text-xl text-white/60 max-w-md mb-4 leading-relaxed">
                        Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
                    </p>
                    <p className="text-lg text-white/40 max-w-md">
                        Every component is tuned for balance, power, and comfort—hour after hour.
                    </p>
                </Section>
            </div>

            {/* 40-65% Noise Cancelling - Right Aligned */}
            <div className="h-[150vh] flex items-center justify-end">
                <Section align="right">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white text-right">
                        Adaptive noise <br /> cancelling, redefined.
                    </h3>
                    <ul className="space-y-4 text-xl text-white/60 max-w-md text-right">
                        <li className="flex justify-end gap-3">
                            <span>Multi-microphone array listens in every direction.</span>
                        </li>
                        <li className="flex justify-end gap-3">
                            <span>Real-time noise analysis adjusts to your environment.</span>
                        </li>
                        <li className="flex justify-end gap-3">
                            <span className="text-sony-blue">Your music stays pure—planes, trains, and crowds fade away.</span>
                        </li>
                    </ul>
                </Section>
            </div>

            {/* 65-85% Sound - Center/Left */}
            <div className="h-[120vh] flex items-center">
                <Section align="left">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                        Immersive, <br /> lifelike sound.
                    </h3>
                    <p className="text-xl text-white/60 max-w-md mb-6 leading-relaxed">
                        High-performance drivers unlock detail, depth, and texture in every track.
                    </p>
                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 max-w-lg">
                        <h4 className="text-lg font-semibold text-sony-cyan mb-2">AI-Enhanced Upscaling</h4>
                        <p className="text-sm text-white/50">
                            Restores clarity to compressed audio, so every note feels alive.
                        </p>
                    </div>
                </Section>
            </div>

            {/* 85-100% Reassembly & CTA - Center */}
            <div className="h-[90vh] flex items-center justify-center">
                <Section align="center">
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        Hear everything. <br /> Feel nothing else.
                    </h2>
                    <p className="text-2xl text-white/60 mb-10 font-light">
                        WH-1000XM6. Designed for focus, crafted for comfort.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 items-center">
                        <button className="px-10 py-4 bg-white text-black font-bold rounded-full text-lg hover:bg-sony-cyan hover:text-white transition-colors duration-300">
                            Experience WH-1000XM6
                        </button>
                        <a href="#" className="text-white/60 hover:text-white underline decoration-white/30 hover:decoration-white transition-all">
                            See full specs
                        </a>
                    </div>
                </Section>
            </div>
        </div>
    );
}
