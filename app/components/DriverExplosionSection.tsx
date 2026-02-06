"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";

// Text stages configuration - each stage appears at specific scroll percentages
const EXPLOSION_STAGES = [
    {
        id: "intro",
        startPercent: 0,
        endPercent: 15,
        title: "Engineering Excellence",
        subtitle: "Explore the technology inside",
        description: "Scroll to deconstruct the 30mm driver unit and discover what makes WH-1000XM6 exceptional.",
    },
    {
        id: "housing",
        startPercent: 15,
        endPercent: 35,
        title: "Acoustic Enclosure",
        subtitle: "Precision-molded housing",
        description: "The driver housing is engineered from specialized polymers that eliminate unwanted resonance while maintaining structural integrity.",
    },
    {
        id: "diaphragm",
        startPercent: 35,
        endPercent: 55,
        title: "Ultra-Thin Diaphragm",
        subtitle: "12μm liquid crystal polymer film",
        description: "Our proprietary diaphragm responds to micro-signals with extraordinary accuracy, reproducing frequencies from 4Hz to 40kHz.",
    },
    {
        id: "magnet",
        startPercent: 55,
        endPercent: 75,
        title: "Neodymium Magnet Array",
        subtitle: "High-flux magnetic circuit",
        description: "Powerful rare-earth magnets create an intense magnetic field, driving the voice coil with precision and authority.",
    },
    {
        id: "voicecoil",
        startPercent: 75,
        endPercent: 100,
        title: "Copper-Clad Voice Coil",
        subtitle: "Aluminum wire, copper-coated",
        description: "The lightweight voice coil delivers rapid transient response while maintaining the power handling for deep, impactful bass.",
    },
];

function ExplosionText({ scrollProgress }: { scrollProgress: number }) {
    const currentStage = EXPLOSION_STAGES.find(
        (stage) => scrollProgress >= stage.startPercent && scrollProgress < stage.endPercent
    ) || EXPLOSION_STAGES[EXPLOSION_STAGES.length - 1];

    return (
        <div className="absolute left-0 top-0 h-full w-full pointer-events-none">
            <div className="sticky top-0 h-screen flex items-center">
                <div className="w-full max-w-md ml-8 md:ml-16 lg:ml-24">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStage.id}
                            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="space-y-4"
                        >
                            <motion.span
                                className="text-sony-cyan text-sm font-medium tracking-widest uppercase"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                {currentStage.subtitle}
                            </motion.span>

                            <motion.h2
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.15 }}
                            >
                                {currentStage.title}
                            </motion.h2>

                            <motion.p
                                className="text-lg text-white/60 leading-relaxed max-w-sm"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.25 }}
                            >
                                {currentStage.description}
                            </motion.p>

                            {/* Progress indicator */}
                            <motion.div
                                className="flex gap-2 pt-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.35 }}
                            >
                                {EXPLOSION_STAGES.map((stage, i) => (
                                    <div
                                        key={stage.id}
                                        className={`h-1 rounded-full transition-all duration-300 ${stage.id === currentStage.id
                                                ? "w-8 bg-sony-cyan"
                                                : "w-2 bg-white/20"
                                            }`}
                                    />
                                ))}
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

export default function DriverExplosionSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [scrollPercent, setScrollPercent] = useState(0);

    const frameCount = 240; // Total frames in Driver-explosion

    // Scroll progress for the entire sequence container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll (0-1) to frame index (0-239)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        // Preload images from Driver-explosion folder
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];

            const promises = Array.from({ length: frameCount }).map((_, i) => {
                return new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    const frameNumber = (i + 1).toString().padStart(3, "0");
                    img.src = `/Driver-explosion/ezgif-frame-${frameNumber}.jpg`;
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve();
                    };
                    img.onerror = reject;
                });
            });

            try {
                await Promise.all(promises);
                setImages(loadedImages);
                setLoaded(true);
            } catch (error) {
                console.error("Failed to load driver images", error);
            }
        };

        loadImages();
    }, []);

    useEffect(() => {
        const render = () => {
            if (!canvasRef.current || !loaded || images.length === 0) return;

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            let currentFrame = Math.round(frameIndex.get());
            if (currentFrame < 0) currentFrame = 0;
            if (currentFrame >= frameCount) currentFrame = frameCount - 1;

            const img = images[currentFrame];
            if (!img) return;

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Position the driver on the right side of the screen
            const maxScale = Math.min(canvas.width * 0.6 / img.width, canvas.height * 0.8 / img.height);
            const scale = maxScale;

            const w = img.width * scale;
            const h = img.height * scale;
            // Position canvas drawing to the right
            const x = canvas.width * 0.55 - w * 0.3;
            const y = (canvas.height - h) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#050505";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, x, y, w, h);
        };

        const unsubscribe = frameIndex.on("change", () => {
            render();
            // Update scroll percent for text transitions
            setScrollPercent(scrollYProgress.get() * 100);
        });

        if (loaded) render();
        window.addEventListener("resize", render);

        return () => {
            unsubscribe();
            window.removeEventListener("resize", render);
        };
    }, [loaded, frameIndex, images, scrollYProgress]);

    return (
        <section ref={containerRef} className="relative h-[500vh] bg-sony-black">
            {/* Canvas Background */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="block w-full h-full" />

                {/* Loading State */}
                {!loaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-sony-black">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-2 border-sony-cyan border-t-transparent rounded-full animate-spin" />
                            <span className="text-white/40 text-sm tracking-widest uppercase">
                                Loading Driver Technology...
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Dynamic Text Overlay */}
            <ExplosionText scrollProgress={scrollPercent} />
        </section>
    );
}
