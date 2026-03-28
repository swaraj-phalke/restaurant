"use client";

import Image from "next/image";
import { Heading2, Paragraph, Caption } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function AboutSection() {
    return (
        <section
            id="about"
            className="py-24 lg:py-40 px-6 bg-surface overflow-hidden"
        >
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* TEXT CONTENT */}
                    <div className="order-2 lg:order-1">
                        <Reveal>
                            <Caption className="mb-4 block text-primary uppercase tracking-widest">
                                Our Philosophy
                            </Caption>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <Heading2 className="mb-8 block">
                                Where Tradition Meets{" "}
                                <span className="italic text-white">Innovation</span>
                            </Heading2>
                        </Reveal>

                        <Reveal delay={0.4}>
                            <Paragraph className="mb-8 text-lg text-secondary">
                                At Lumière, we believe that dining is more than just sustenance—it
                                is an art form. Our team of world-class chefs selects only the
                                finest, seasonal ingredients to craft dishes that challenge the
                                palate and warm the soul.
                            </Paragraph>

                            <Paragraph className="mb-10 text-muted">
                                Drawing inspiration from French heritage and modern culinary
                                techniques, we curate an experience that transcends the ordinary.
                                Every plate is a canvas, and every bite is a masterpiece.
                            </Paragraph>
                        </Reveal>

                        <Reveal delay={0.6}>
                            <Button
                                variant="outline"
                                className="text-primary border-primary/30 hover:bg-primary/10"
                            >
                                Our Story
                            </Button>
                        </Reveal>
                    </div>

                    {/* IMAGE GRID */}
                    <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">

                        {/* IMAGE 1 */}
                        <Reveal delay={0.3} width="100%" className="pt-12">
                            <div className="relative aspect-[3/4] z-20 w-full overflow-hidden rounded-sm">
                                <Image
                                    src="https://plus.unsplash.com/premium_photo-1670984939096-f3cfd48c7408?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzdGF1cmFudCUyMGludGVyaW9yfGVufDB8fDB8fHww"
                                    alt="Chef plating a dish"
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 hover:scale-110"
                                    priority
                                />
                            </div>
                        </Reveal>

                        {/* IMAGE 2 */}
                        <Reveal delay={0.5} width="100%">
                            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
                                <Image
                                    src="https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudCUyMGludGVyaW9yfGVufDB8fDB8fHww"
                                    alt="Restaurant interior"
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 hover:scale-110"
                                />
                            </div>
                        </Reveal>

                    </div>
                </div>
            </div>
        </section>
    );
}
