"use client";

import { Heading2, Caption } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ReservationSection() {
    return (
        <section className="py-24 bg-surface relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
                <Reveal>
                    <Caption>Book a Table</Caption>
                </Reveal>
                <Reveal delay={0.2}>
                    <Heading2 className="mt-4 mb-12">Reserve Your Experience</Heading2>
                </Reveal>

                <Reveal delay={0.4} className="bg-background/50 backdrop-blur-sm border border-white/5 p-8 md:p-12 rounded-lg">
                    <form className="grid md:grid-cols-2 gap-8 text-left" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm uppercase tracking-widest text-primary/80">Date</label>
                            <input
                                type="date"
                                className="bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-sans placeholder:text-white/20"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm uppercase tracking-widest text-primary/80">Time</label>
                            <select className="bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-sans appearance-none">
                                <option className="bg-surface text-white">18:00</option>
                                <option className="bg-surface text-white">19:00</option>
                                <option className="bg-surface text-white">20:00</option>
                                <option className="bg-surface text-white">21:00</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm uppercase tracking-widest text-primary/80">Guests</label>
                            <select className="bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-sans appearance-none">
                                <option className="bg-surface text-white">2 Guests</option>
                                <option className="bg-surface text-white">3 Guests</option>
                                <option className="bg-surface text-white">4 Guests</option>
                                <option className="bg-surface text-white">5+ Guests (Please Call)</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm uppercase tracking-widest text-primary/80">Occasion</label>
                            <select className="bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-sans appearance-none">
                                <option className="bg-surface text-white">Casual Dining</option>
                                <option className="bg-surface text-white">Birthday</option>
                                <option className="bg-surface text-white">Anniversary</option>
                                <option className="bg-surface text-white">Business Meal</option>
                            </select>
                        </div>

                        <div className="md:col-span-2 mt-8 flex justify-center">
                            <Button variant="premium" size="lg" className="w-full md:w-auto min-w-[200px]">
                                Confirm Reservation
                            </Button>
                        </div>
                    </form>

                    <p className="mt-8 text-white/40 text-sm font-sans">
                        For parties larger than 8 or private dining inquiries, please contact us directly at <span className="text-primary">+1 (234) 567-890</span>.
                    </p>
                </Reveal>
            </div>
        </section>
    );
}
