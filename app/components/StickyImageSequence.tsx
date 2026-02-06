"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function StickyImageSequence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    const frameCount = 240; // Total frames found

    // Scroll progress for the entire sequence container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll (0-1) to frame index (0-239)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        // Preload images
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];

            // Create a promise for each image load
            const promises = Array.from({ length: frameCount }).map((_, i) => {
                return new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    // Format: ezgif-frame-001.jpg, ezgif-frame-010.jpg, ezgif-frame-100.jpg
                    const frameNumber = (i + 1).toString().padStart(3, "0");
                    img.src = `/Headphone-explosion/ezgif-frame-${frameNumber}.jpg`;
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
                console.error("Failed to load images", error);
            }
        };

        loadImages();
    }, []);

    useEffect(() => {
        // Render loop
        const render = () => {
            if (!canvasRef.current || !loaded || images.length === 0) return;

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            // Current frame from motion value
            let currentFrame = Math.round(frameIndex.get());
            // Clamp
            if (currentFrame < 0) currentFrame = 0;
            if (currentFrame >= frameCount) currentFrame = frameCount - 1;

            const img = images[currentFrame];
            if (!img) return;

            // Draw image covering the canvas (object-fit: contain/cover simulation)
            // The prompt says "headphones appear to float in unified void" and identical bg using matte black.
            // We will just center it.

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.9; // Scale to fit with some padding
            // Actually, prompt says "full-screen area... centered and scaled to fit while preserving aspect ratio"
            // Let's do 'contain' style scaling logic

            const w = img.width * scale;
            const h = img.height * scale;
            const x = (canvas.width - w) / 2;
            const y = (canvas.height - h) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Fill background if needed to match image matte, but image is likely black bg.
            // We should ensure the canvas is transparent or matching bg.
            // Prompt: "seamless... background color MUST perfectly match"
            ctx.fillStyle = "#050505";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, x, y, w, h);
        };

        // Use raw requestAnimationFrame for smoother playback linked to scroll if motion value updates don't trigger re-render
        // Framer motion values are outside react render cycle often.
        // We can listen to the change.

        const unsubscribe = frameIndex.on("change", () => {
            render();
        });

        // Initial render
        if (loaded) render();

        // Handle resize
        window.addEventListener("resize", render);

        return () => {
            unsubscribe();
            window.removeEventListener("resize", render);
        };
    }, [loaded, frameIndex, images]);

    return (
        <div ref={containerRef} className="relative h-[600vh] bg-sony-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="block w-full h-full" />

                {/* Loading State - Premium Fade */}
                {!loaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-sony-black text-white/40 text-sm tracking-widest uppercase">
                        Loading Experience...
                    </div>
                )}
            </div>

            {/* Scroll Triggers / Spacer */}
            {/* This component just renders the canvas. We will overlay text in the parent or as children if we want. 
          Actually, let's keep this as just the background engine. 
      */}
        </div>
    );
}
