"use client";

import { Heading2, Paragraph } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export function ContactSection() {
    return (
        <section id="contact" className="min-h-screen relative flex items-center bg-background">
            {/* Map Background (Placeholder) */}
            <div className="absolute inset-0 z-0 opacity-40 grayscale">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                ></iframe>
                <div className="absolute inset-0 bg-background/80" /> {/* Overlay to fade map */}
            </div>

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2">
                <Reveal className="bg-surface/90 backdrop-blur-md p-10 md:p-16 rounded-sm border border-white/5 shadow-2xl">
                    <Heading2 className="mb-8">Find Us</Heading2>

                    <div className="space-y-8">
                        <div>
                            <h4 className="text-primary font-serif text-xl mb-2">Location</h4>
                            <Paragraph>
                                123 Culinary Hub,<br />
                                Metropolis Ave, New York, NY 10012
                            </Paragraph>
                        </div>

                        <div>
                            <h4 className="text-primary font-serif text-xl mb-2">Hours</h4>
                            <div className="grid grid-cols-2 gap-4 text-white/70 font-sans">
                                <span>Monday - Sunday</span>
                                <span>17:00 - 23:00</span>

                                <span>Happy Hour</span>
                                <span>17:00 - 19:00</span>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-primary font-serif text-xl mb-2">Contact</h4>
                            <Paragraph className="mb-2">reserve@lumiere.com</Paragraph>
                            <Paragraph>+1 (234) 567-890</Paragraph>
                        </div>

                        <Button variant="outline" className="mt-4 gap-2">
                            Get Directions <ExternalLink size={16} />
                        </Button>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
