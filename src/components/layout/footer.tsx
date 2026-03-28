import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-surface py-20 px-6 border-t border-white/5">
            <div className="container mx-auto flex flex-col items-start gap-12 lg:flex-row lg:justify-between">
                <div className="flex flex-col gap-6 max-w-sm">
                    <Link href="/" className="font-serif text-3xl text-white tracking-widest font-bold">
                        LUMIÈRE
                    </Link>
                    <p className="text-white/60 leading-relaxed font-sans">
                        A culinary sanctuary where taste meets art. Experience the finest dining in an atmosphere of refined elegance.
                    </p>
                    <div className="flex gap-6 mt-2">
                        <Link href="#" className="text-white/60 hover:text-primary transition-colors">
                            <Instagram size={20} />
                        </Link>
                        <Link href="#" className="text-white/60 hover:text-primary transition-colors">
                            <Twitter size={20} />
                        </Link>
                        <Link href="#" className="text-white/60 hover:text-primary transition-colors">
                            <Facebook size={20} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24 w-full lg:w-auto">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-primary font-serif text-lg tracking-wide uppercase">Discover</h4>
                        <Link href="#about" className="text-white/60 hover:text-white transition-colors">About</Link>
                        <Link href="#menu" className="text-white/60 hover:text-white transition-colors">Menu</Link>
                        <Link href="#ambience" className="text-white/60 hover:text-white transition-colors">Ambience</Link>
                        <Link href="#team" className="text-white/60 hover:text-white transition-colors">Team</Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-primary font-serif text-lg tracking-wide uppercase">Contact</h4>
                        <p className="text-white/60">
                            123 Culinary Ave,<br />
                            Metropolis, NY 10012
                        </p>
                        <a href="tel:+1234567890" className="text-white/60 hover:text-white transition-colors">+1 (234) 567-890</a>
                        <a href="mailto:reserve@lumiere.com" className="text-white/60 hover:text-white transition-colors">reserve@lumiere.com</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-primary font-serif text-lg tracking-wide uppercase">Hours</h4>
                        <p className="text-white/60">
                            Mon - Sun<br />
                            17:00 - 23:00
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
                <p>© 2024 Lumière Restaurant. All rights reserved.</p>
                <div className="flex gap-8">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
