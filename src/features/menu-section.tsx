"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heading2, Caption, Paragraph } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const categories = ["Starters", "Mains", "Desserts", "Drinks"];

const menuItems = {
    Starters: [
        { name: "Scallops & Caviar", description: "Pan-seared scallops, beluga caviar, saffron foam", price: "$32" },
        { name: "Wagyu Carpaccio", description: "Thinly sliced A5 Wagyu, truffle oil, parmesan crisps", price: "$28" },
        { name: "Burrata & Fig", description: "Fresh burrata, caramelized figs, balsamic glaze", price: "$24" },
    ],
    Mains: [
        { name: "Truffle Risotto", description: "Arborio rice, black truffle, wild mushroom medley", price: "$45" },
        { name: "Herb-Crusted Lamb", description: "Rack of lamb, rosemary jus, fondant potatoes", price: "$52" },
        { name: "Miso Glazed Cod", description: "Black cod, miso marinade, bok choy, ginger dashi", price: "$48" },
    ],
    Desserts: [
        { name: "Gold Leaf Chocolate Tart", description: "70% dark chocolate, salted caramel, edible gold", price: "$22" },
        { name: "Lemon Basil Sorbet", description: "Zesty lemon sorbet with a hint of fresh basil", price: "$16" },
    ],
    Drinks: [
        { name: "The Alchemist", description: "Gin, elderflower, cucumber smoke, gold dust", price: "$20" },
        { name: "Smoked Old Fashioned", description: "Bourbon, maple syrup, angostura bitters, oak smoke", price: "$24" },
    ]
};

export function MenuSection() {
    const [activeCategory, setActiveCategory] = useState("Starters");

    return (
        <section id="menu" className="py-24 lg:py-32 px-6 bg-background">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <Reveal>
                        <Caption>Gastronomy</Caption>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <Heading2 className="mt-4">Curated Menu</Heading2>
                    </Reveal>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-white/10 pb-4">
                    {categories.map((category, index) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "text-lg uppercase tracking-widest pb-4 transition-all relative hover:text-primary",
                                activeCategory === category ? "text-primary" : "text-white/40"
                            )}
                        >
                            {category}
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="grid md:grid-cols-2 gap-x-12 gap-y-16"
                        >
                            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                                <div key={index} className="group relative">
                                    <div className="flex justify-between items-baseline mb-2 border-b border-white/10 pb-2 group-hover:border-primary/50 transition-colors duration-500">
                                        <h3 className="text-2xl font-serif text-white group-hover:text-primary transition-colors">{item.name}</h3>
                                        <span className="text-lg font-mono text-primary/80">{item.price}</span>
                                    </div>
                                    <p className="text-white/50 group-hover:text-white/70 transition-colors font-sans">{item.description}</p>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
