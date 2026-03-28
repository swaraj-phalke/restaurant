"use client";

import Image from "next/image";
import { Heading2, Caption, Paragraph } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

const signatureDishes = [
    {
        name: "Ramen",
        description: "Dry-aged duck breast, cherry glaze, parsnip puree",
        image: "https://plus.unsplash.com/premium_photo-1664475934279-2631a25c42ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHJhbWVufGVufDB8fDB8fHww"
    },
    {
        name: "Ocean's Velvet",
        description: "Seared bluefin tuna, avocado mousse, citrus foam",
        image: "https://images.unsplash.com/photo-1546241072-48010ad2862c?q=80&w=1974&auto=format&fit=crop"
    },
    {
        name: "Okonomiyaki",
        description: "Wild mushroom tart, truffled cream, edible moss",
        image: "https://images.unsplash.com/photo-1648221825803-4e02a95bf062?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8T2tvbm9taXlha2l8ZW58MHx8MHx8fDA%3D"
    }
];

export function SignatureSection() {
    return (
        <section className="py-24 bg-surface text-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <Reveal>
                        <Caption>Chef's Selection</Caption>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <Heading2 className="mt-4">Signature Creations</Heading2>
                    </Reveal>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {signatureDishes.map((dish, index) => (
                        <Reveal key={index} delay={0.2 * index} className="group cursor-pointer">
                            <div className="relative h-[500px] w-full overflow-hidden rounded-sm mb-6">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                                <Image
                                    src={dish.image}
                                    alt={dish.name}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-serif mb-2 group-hover:text-primary transition-colors">{dish.name}</h3>
                                <p className="text-white/60 font-sans">{dish.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
