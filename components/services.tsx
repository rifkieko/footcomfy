"use client";

import { Footprints, Feather, Layers, Wind, Zap, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WHATSAPP_URL } from "@/lib/site";

const services = [
  {
    icon: Footprints,
    title: "Sneakers Biasa",
    desc: "Cuci menyeluruh untuk sepatu sneakers harianmu, luar dan dalam.",
    price: "Rp30.000",
  },
  {
    icon: Feather,
    title: "Suede",
    desc: "Perawatan khusus bahan suede agar tetap lembut dan tidak rusak.",
    price: "Rp35.000",
  },
  {
    icon: Layers,
    title: "Leather / Kulit",
    desc: "Pembersihan dan conditioning untuk merawat sepatu bahan kulit.",
    price: "Rp35.000",
  },
  {
    icon: Wind,
    title: "Sandal / Flatshoes",
    desc: "Bikin sandal dan flatshoes kembali bersih, wangi, dan kinclong.",
    price: "Rp25.000",
  },
  {
    icon: Zap,
    title: "Express Service",
    desc: "Butuh cepat? Selesai di hari yang sama dengan tambahan kecil.",
    price: "+Rp10.000 / item",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Perawatan untuk setiap jenis sepatu"
          description="Dari sneakers harian hingga bahan suede dan kulit, kami punya perawatan khusus untuk setiap pasang."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} direction="up" delay={(i % 3) * 0.06}>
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
                    <p className="text-xs text-muted-foreground">Mulai dari</p>
                    <p className="text-base font-bold text-primary">
                      {service.price}
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order layanan ${service.title}`}
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-secondary"
                  >
                    Order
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
