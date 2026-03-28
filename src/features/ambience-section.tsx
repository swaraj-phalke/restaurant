"use client";

import Image from "next/image";
import { Heading2, Caption } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

const images = [
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop", // Warm Interior
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop", // Chef Detail
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop", // Cocktails
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop", // Food Detail
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop", // Restaurant Wide
];

export function AmbienceSection() {
    return (
        <section id="ambience" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column: Sticky Content + Specific Feature Image */}
                    <div className="lg:sticky lg:top-32 h-fit order-1 flex flex-col gap-12">
                        {/* Text Block */}
                        <div>
                            <Reveal>
                                <Caption className="text-lg">The Atmosphere</Caption>
                            </Reveal>
                            <Reveal delay={0.2}>
                                <Heading2 className="mt-4 mb-8 text-5xl lg:text-7xl leading-tight">
                                    Designed for <br />
                                    <span className="text-white italic">Intimacy</span>
                                </Heading2>
                            </Reveal>
                            <Reveal delay={0.4}>
                                <p className="text-white/80 text-xl lg:text-2xl leading-relaxed max-w-lg font-sans font-light">
                                    Every corner of Lumière is meticulously designed to create an immersive environment.
                                    Warm lighting, natural textures, and acoustic perfection come together
                                    to set the stage for unforgettable conversations.
                                </p>
                            </Reveal>
                        </div>

                        {/* Feature Image below text to fill space */}
                        <Reveal delay={0.6} width="100%">
                            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-sm group">
                                <Image
                                    src={images[0]}
                                    alt="Ambience Highlight"
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                            </div>
                        </Reveal>
                    </div>

                    {/* Right Column: Masonry / Grid */}
                    <div className="grid grid-cols-2 gap-4 order-2">
                        {images.slice(1).map((src, i) => (
                            <Reveal key={i} delay={0.1 * i} width="100%" className={i % 3 === 0 ? "col-span-2" : "col-span-1"}>
                                <div className="relative w-full aspect-square md:aspect-[4/3] overflow-hidden rounded-sm group">
                                    <Image
                                        src={src}
                                        alt="Ambience"
                                        fill
                                        unoptimized
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
