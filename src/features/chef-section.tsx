"use client";

import Image from "next/image";
import { Heading2, Paragraph, Caption } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

export function ChefSection() {
    return (
        <section id="team" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Chef Portrait */}
                    <Reveal delay={0.3} width="100%">
                        <div className="relative aspect-[3/4] lg:aspect-square w-full max-w-lg mx-auto overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700">
                            <Image
                                src="https://images.unsplash.com/photo-1532635211-8ec15f2ce05c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJlc3RhdXJhbnQlMjBjaGVmfGVufDB8fDB8fHww"
                                alt="Head Chef"
                                fill

                                className="object-cover"
                            />
                        </div>
                    </Reveal>

                    {/* Bio */}
                    <div>
                        <Reveal delay={0.3} width="100%">
                            <Caption className="mb-4 block">Meet the Chef</Caption>
                        </Reveal>
                        <Reveal delay={0.5}>
                            <Heading2 className="mb-6">
                                Chef Antoine <br />
                                <span className="text-white italic">Laurent</span>
                            </Heading2>
                        </Reveal>
                        <Reveal delay={0.4}>
                            <Paragraph className="mb-6">
                                With over two decades of experience in Michelin-starred kitchens across Paris and Tokyo,
                                Chef Antoine brings a unique global perspective to Lumière. His philosophy is simple:
                                respect the ingredient, and let nature speak.
                            </Paragraph>
                            <Paragraph className="mb-8">
                                "Cooking is an act of love. It is about creating a memory that lingers long after
                                the last bite is gone."
                            </Paragraph>
                        </Reveal>

                        <Reveal delay={0.6}>
                            <div className="relative w-32 h-16 opacity-60">
                                {/* Signature Image or stylistic text */}
                                <div className="font-script text-4xl text-primary font-bold italic font-serif">A. Laurent</div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
