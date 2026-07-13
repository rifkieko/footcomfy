import { Check, Zap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WHATSAPP_URL } from "@/lib/site";

const plans = [
  {
    name: "Sneakers Biasa",
    price: "Rp30.000",
    features: ["Cuci menyeluruh luar & dalam", "Bersihkan tali & insole", "Pengeringan aman"],
    popular: false,
  },
  {
    name: "Suede",
    price: "Rp35.000",
    features: ["Perawatan khusus bahan suede", "Sikat lembut anti rusak", "Warna kembali segar"],
    popular: true,
  },
  {
    name: "Leather / Kulit",
    price: "Rp35.000",
    features: ["Pembersihan bahan kulit", "Conditioning & poles", "Kulit lembut & terlindungi"],
    popular: false,
  },
  {
    name: "Sandal / Flatshoes",
    price: "Rp25.000",
    features: ["Cuci sandal & flatshoes", "Hilangkan noda membandel", "Wangi & kinclong"],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Price List"
        title="Harga jujur, hasil maksimal"
        description="Pilih layanan sesuai jenis sepatumu. Tanpa biaya tersembunyi."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} direction="up" delay={i * 0.06} className="h-full">
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                plan.popular
                  ? "border-secondary bg-primary text-primary-foreground"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Terlaris
                </span>
              )}
              <h3
                className={`text-base font-bold ${
                  plan.popular ? "text-primary-foreground" : "text-primary"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`mt-3 text-3xl font-bold ${
                  plan.popular ? "text-primary-foreground" : "text-primary"
                }`}
              >
                {plan.price}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span
                      className={
                        plan.popular
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-transform hover:scale-[1.03] ${
                  plan.popular
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
              >
                Order Sekarang
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal direction="up" delay={0.1}>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-secondary/30 bg-secondary/5 px-6 py-5 text-center sm:flex-row">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <Zap className="h-5 w-5" />
          </span>
          <p className="text-sm font-medium text-primary sm:text-base">
            <span className="font-bold">Layanan Express</span> — selesai di hari
            yang sama, hanya <span className="font-bold">+Rp10.000 / item</span>.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
