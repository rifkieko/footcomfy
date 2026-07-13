import {
  BadgeCheck,
  ShieldCheck,
  Clock,
  Truck,
  Wallet,
  RefreshCcw,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const features = [
  {
    icon: BadgeCheck,
    title: "Professional Technicians",
    desc: "Certified experts with years of experience handling every type of footwear.",
  },
  {
    icon: ShieldCheck,
    title: "Material-Safe Cleaning",
    desc: "Gentle, premium-grade products that protect leather, suede, canvas, and knit.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "Most services completed within 1–3 days without compromising quality.",
  },
  {
    icon: Truck,
    title: "Pickup & Delivery",
    desc: "Free doorstep pick-up and delivery so you never leave your home.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    desc: "Transparent, honest pricing with no hidden fees or surprise charges.",
  },
  {
    icon: RefreshCcw,
    title: "Service Warranty",
    desc: "Not happy with the result? We'll re-clean your shoes free of charge.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Why FootComfy"
        title="Care your shoes deserve"
        description="We combine craftsmanship, premium products, and genuine care to deliver results you can see and trust."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} direction="up" delay={i * 0.06}>
            <div className="group h-full rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-secondary">
                <feature.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-primary">
                {feature.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {feature.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
