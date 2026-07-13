import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Services } from "@/components/services";
import { Pricing } from "@/components/pricing";
import { HowItWorks } from "@/components/how-it-works";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { Stats } from "@/components/stats";
import { Faq } from "@/components/faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />
        <Services />
        <Pricing />
        <HowItWorks />
        <Gallery />
        <Testimonials />
        <Stats />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
