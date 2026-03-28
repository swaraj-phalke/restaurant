import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/features/hero-section";
import { AboutSection } from "@/features/about-section";
import { MenuSection } from "@/features/menu-section";
import { SignatureSection } from "@/features/signature-section";
import { AmbienceSection } from "@/features/ambience-section";
import { ChefSection } from "@/features/chef-section";
import { ReservationSection } from "@/features/reservation-section";
import { ReviewsSection } from "@/features/reviews-section";
import { ContactSection } from "@/features/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SignatureSection />
      <MenuSection />
      <AmbienceSection />
      <ChefSection />
      <ReviewsSection />
      <ReservationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
