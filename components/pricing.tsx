import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WHATSAPP_URL } from "@/lib/site";

const plans = [
  {
    name: "Fast Cleaning",
    price: "Rp35.000",
    features: ["Surface dirt removal", "Lace & insole clean", "Quick dry finish"],
    popular: false,
  },
  {
    name: "Deep Cleaning",
    price: "Rp60.000",
    features: ["Interior & exterior", "Stain treatment", "Deodorize", "Midsole detailing"],
    popular: false,
  },
  {
    name: "Premium Treatment",
    price: "Rp95.000",
    features: [
      "Full deep clean",
      "Protective coating",
      "Sole whitening",
      "Priority handling",
    ],
    popular: true,
  },
  {
    name: "Unyellowing",
    price: "Rp120.000",
    features: ["Sole de-yellowing", "UV treatment", "Restore bright white"],
    popular: false,
  },
  {
    name: "Repaint",
    price: "Rp200.000",
    features: ["Color restoration", "Custom recolor", "Sealant protection", "Full detailing"],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        description="Pick the treatment that fits your shoes. No hidden fees, ever."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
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
                  Most Popular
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
                className={`mt-3 text-2xl font-bold ${
                  plan.popular ? "text-primary-foreground" : "text-primary"
                }`}
              >
                {plan.price}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.popular ? "text-accent" : "text-accent"
                      }`}
                    />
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
                Book Now
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
