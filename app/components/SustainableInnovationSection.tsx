"use client";

import { useEffect, useRef, useState } from "react";

interface FeatureCard {
    title: string;
    description: string;
    icon: React.ReactNode;
}

const featureCards: FeatureCard[] = [
    {
        title: "Environmentally Conscious",
        description: "Made with industry-leading recycled plastic materials from automobile parts.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "Plastic-Free Packaging",
        description: "Packaging designed without plastic using low-toxicity principles.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 3l8 4.5v9l-8 4.5l-8 -4.5v-9l8 -4.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 12l8 -4.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 12v9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 12l-8 -4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "Precise Voice Pickup",
        description: "Beamforming microphones isolate your voice in noisy environments.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1 -6 0v-6a3 3 0 0 1 3 -3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19 10v1a7 7 0 0 1 -14 0v-1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 18v4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 22h8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "V1 Integrated Processor",
        description: "Powers advanced HD noise cancellation performance.",
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="9" y="9" width="6" height="6" rx="1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 1v3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 1v3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 20v3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 20v3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 9h3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 14h3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M1 9h3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M1 14h3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
];

function FeatureCardComponent({ card, index }: { card: FeatureCard; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setIsVisible(true), index * 100);
                }
            },
            { threshold: 0.2 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, [index]);

    return (
        <div
            ref={cardRef}
            className={`
                relative p-8 md:p-10 rounded-[20px] 
                bg-gradient-to-br from-white/[0.08] to-white/[0.02]
                border border-white/[0.08]
                backdrop-blur-sm
                transition-all duration-500 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
            style={{
                transitionDelay: isVisible ? "0ms" : `${index * 100}ms`,
            }}
        >
            {/* Cyan glow effect - always visible */}
            <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-sony-cyan/10 to-transparent opacity-100" />

            {/* Icon */}
            <div className="relative mb-6 text-sony-cyan">
                {card.icon}
            </div>

            {/* Title */}
            <h3 className="relative text-xl md:text-2xl font-semibold text-white mb-3 tracking-tight">
                {card.title}
            </h3>

            {/* Description */}
            <p className="relative text-base md:text-lg text-white/50 leading-relaxed">
                {card.description}
            </p>
        </div>
    );
}

export default function SustainableInnovationSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [headerVisible, setHeaderVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHeaderVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 md:py-32 lg:py-40 px-6 md:px-12 lg:px-20 bg-black"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div
                    className={`
                        text-center mb-16 md:mb-20 lg:mb-24
                        transition-all duration-700 ease-out
                        ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
                    `}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
                        Sustainable Innovation
                    </h2>
                    <p className="text-lg md:text-xl text-white/40 tracking-wide">
                        Designed for the future.
                    </p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {featureCards.map((card, index) => (
                        <FeatureCardComponent key={index} card={card} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
