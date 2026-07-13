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
    title: "Dikerjakan Ahlinya",
    desc: "Tim berpengalaman yang paham cara merawat setiap jenis sepatu.",
  },
  {
    icon: ShieldCheck,
    title: "Aman untuk Semua Bahan",
    desc: "Produk pembersih premium yang aman untuk kulit, suede, kanvas, dan knit.",
  },
  {
    icon: Clock,
    title: "Bisa Express Sehari",
    desc: "Butuh cepat? Ada layanan express selesai di hari yang sama.",
  },
  {
    icon: Truck,
    title: "Proses Cepat & Rapi",
    desc: "Pengerjaan rapi dan teliti supaya hasilnya maksimal setiap pasang.",
  },
  {
    icon: Wallet,
    title: "Harga Terjangkau",
    desc: "Harga jujur dan transparan tanpa biaya tersembunyi.",
  },
  {
    icon: RefreshCcw,
    title: "Hasil Memuaskan",
    desc: "Dari kotor ke kinclong, sepatumu kembali bersih dan segar.",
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
