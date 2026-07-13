import { MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WHATSAPP_URL, CONTACT } from "@/lib/site";

export function Cta() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
      <Reveal direction="scale">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center shadow-xl md:px-12 md:py-20">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary/20 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-accent/20 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground text-balance sm:text-4xl">
              Siap Bikin Sepatumu Kinclong Lagi?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/70 text-pretty">
              Order sekarang dan biar tim FootComfy yang bikin sepatu
              kesayanganmu kembali bersih dan segar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.03] hover:bg-accent/90"
              >
                <MessageCircle className="h-5 w-5" />
                Order via WhatsApp
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/[-\s]/g, "")}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/20 bg-transparent px-7 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                <Phone className="h-5 w-5" />
                Telepon Kami
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
