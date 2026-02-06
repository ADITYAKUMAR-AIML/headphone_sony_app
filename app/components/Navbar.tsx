"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        return scrollY.on("change", (latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/0
        ${isScrolled ? "bg-sony-black/80 backdrop-blur-md border-white/5 py-4" : "bg-transparent py-6"}
      `}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="max-w-[90%] mx-auto flex items-center justify-between">
                {/* Left: Logo */}
                <div className="text-white font-bold tracking-tight text-xl">
                    Sony <span className="font-normal opacity-50 ml-2">WH-1000XM6</span>
                </div>

                {/* Center: Links (Desktop) */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    <a href="/" className="hover:text-white transition-colors">Overview</a>
                    <a href="/technology" className="hover:text-white transition-colors">Technology</a>
                    <a href="/support" className="hover:text-white transition-colors">Support</a>
                </div>

                {/* Right: CTA */}
                <div className="flex items-center gap-4">
                    <a href="#" className="hidden sm:block text-sm text-white/70 hover:text-white transition-colors">Log In</a>
                    <button className="group relative px-5 py-2 rounded-full bg-white/10 overflow-hidden transition-all hover:bg-white/20">
                        <div className="absolute inset-0 bg-gradient-to-r from-sony-blue to-sony-cyan opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                        <span className="relative text-sm font-medium text-white group-hover:text-white transition-colors">
                            Pre-order
                        </span>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
