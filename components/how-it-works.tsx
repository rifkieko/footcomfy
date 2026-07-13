import { MessageSquare, ClipboardList, Receipt } from "lucide-react";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    icon: MessageSquare,
    title: "Hubungi Contact Person",
    desc: "Chat kami lewat WhatsApp dan ceritakan sepatu apa yang mau dicuci.",
  },
  {
    icon: ClipboardList,
    title: "Isi Format Pemesanan",
    desc: "Lengkapi format pemesanan yang tersedia agar order kamu tercatat.",
  },
  {
    icon: Receipt,
    title: "Kirim Bukti Pembayaran",
    desc: "Kirim bukti pembayaran sesuai ketentuan, lalu sepatumu kami proses.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full bg-secondary/20 px-3.5 py-1 text-sm font-semibold uppercase tracking-wide text-primary-foreground">
            Cara Order
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Order gampang, cuma 3 langkah
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/70 text-pretty">
            Dari kotor ke kinclong, prosesnya cepat dan tanpa ribet.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} direction="up" delay={i * 0.1}>
              <div className="relative flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-lg">
                  <step.icon className="h-7 w-7" />
                </span>
                <span className="mt-4 text-sm font-bold text-accent">
                  Langkah {i + 1}
                </span>
                <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
