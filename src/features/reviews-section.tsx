"use client";

import { Heading2, Caption, Paragraph } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { Star } from "lucide-react";

export function ReviewsSection() {
    return (
        <section className="py-24 bg-surface text-center">
            <div className="container mx-auto px-6 max-w-4xl">
                <Reveal>
                    <div className="flex justify-center gap-1 mb-6 text-primary">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                    </div>
                </Reveal>

                <Reveal delay={0.2}>
                    <Heading2 className="text-3xl lg:text-4xl mb-12">
                        "An unforgettable culinary mastery. The attention to detail is simply unmatched."
                    </Heading2>
                </Reveal>

                <Reveal delay={0.4}>
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-1 bg-primary/20" />
                        <p className="text-white font-serif text-xl">The Michelin Guide</p>
                        <Caption className="text-xs">2024 Selection</Caption>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
