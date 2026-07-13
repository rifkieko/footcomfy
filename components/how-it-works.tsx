import { CalendarCheck, PackageCheck, Sparkles, SearchCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book Service",
    desc: "Reach out via WhatsApp and tell us what your shoes need.",
  },
  {
    icon: PackageCheck,
    title: "Pickup",
    desc: "We collect your shoes right from your doorstep for free.",
  },
  {
    icon: Sparkles,
    title: "Professional Cleaning",
    desc: "Our technicians treat your pair with premium care.",
  },
  {
    icon: SearchCheck,
    title: "Quality Check",
    desc: "Every pair is inspected to meet our high standards.",
  },
  {
    icon: Truck,
    title: "Delivered Back",
    desc: "Your refreshed shoes are delivered back to you, good as new.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full bg-secondary/20 px-3.5 py-1 text-sm font-semibold uppercase tracking-wide text-secondary-foreground">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Five simple steps
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/70 text-pretty">
            A seamless, hands-off experience from booking to delivery.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.title} direction="up" delay={i * 0.08}>
              <div className="relative flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-lg">
                  <step.icon className="h-7 w-7" />
                </span>
                <span className="mt-4 text-sm font-bold text-accent">
                  Step {i + 1}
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
