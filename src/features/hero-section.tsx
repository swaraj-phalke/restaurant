"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Heading1, Paragraph } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Video/Image with Parallax */}
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover scale-105"
                >
                    {/* Placeholder video - would be replaced by real asset */}
                    <source src="https://www.pexels.com/download/video/855139/" type="video/mp4" />
                </video>
            </motion.div>

            {/* Hero Content */}
            <div className="container relative z-20 flex flex-col items-center text-center px-4">
                <Reveal>
                    <span className="text-primary tracking-[0.2em] font-medium uppercase text-sm mb-4 block">
                        Est. 2024
                    </span>
                </Reveal>

                <Reveal delay={0.4}>
                    <Heading1 className="mb-6">
                        Taste the <span className="text-primary italic font-light">Artistry</span>
                    </Heading1>
                </Reveal>

                <Reveal delay={0.6}>
                    <Paragraph className="max-w-2xl mb-10 text-lg">
                        A sanctuary of culinary excellence, where every dish tells a story of passion,
                        tradition, and innovation. Embark on a sensory journey like no other.
                    </Paragraph>
                </Reveal>

                <Reveal delay={0.8} className="flex gap-4 items-center justify-center">
                    <Button variant="premium" size="lg">Reserve a Table</Button>
                    <Button variant="outline" size="lg">View Menu</Button>
                </Reveal>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
            </motion.div>
        </section>
    );
}
