"use client";

import {
  Droplets,
  Zap,
  Crown,
  Sun,
  Paintbrush,
  Layers,
  Feather,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WHATSAPP_URL } from "@/lib/site";

const services = [
  {
    icon: Droplets,
    title: "Deep Cleaning",
    desc: "Thorough deep clean for heavily soiled shoes, inside and out.",
    price: "Rp60.000",
  },
  {
    icon: Zap,
    title: "Fast Cleaning",
    desc: "Quick refresh to remove everyday dirt and keep shoes fresh.",
    price: "Rp35.000",
  },
  {
    icon: Crown,
    title: "Premium Cleaning",
    desc: "Meticulous premium treatment with protective finishing.",
    price: "Rp95.000",
  },
  {
    icon: Sun,
    title: "Unyellowing",
    desc: "Restore yellowed soles back to their original bright white.",
    price: "Rp120.000",
  },
  {
    icon: Paintbrush,
    title: "Repaint",
    desc: "Refresh faded colors or fully recolor your favorite pair.",
    price: "Rp200.000",
  },
  {
    icon: Layers,
    title: "Leather Care",
    desc: "Conditioning and polishing to revive and protect leather.",
    price: "Rp85.000",
  },
  {
    icon: Feather,
    title: "Suede Cleaning",
    desc: "Specialized care that keeps suede soft, clean, and vibrant.",
    price: "Rp75.000",
  },
  {
    icon: Briefcase,
    title: "Bag Cleaning",
    desc: "Professional cleaning and restoration for bags of any material.",
    price: "Rp90.000",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Every service your shoes need"
          description="From a quick refresh to a full restoration, we have a specialized treatment for every pair."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} direction="up" delay={(i % 4) * 0.06}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.desc}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Starting at</p>
                    <p className="text-base font-bold text-primary">
                      {service.price}
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Learn more about ${service.title}`}
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-secondary"
                  >
                    Learn More
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
