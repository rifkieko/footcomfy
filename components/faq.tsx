"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const faqs = [
  {
    q: "How long does cleaning take?",
    a: "Most standard cleaning services are completed within 1–3 days. Premium treatments, unyellowing, and repaint services may take a little longer to ensure the best results.",
  },
  {
    q: "Do you clean suede?",
    a: "Yes! We offer specialized suede cleaning using gentle, material-safe products and techniques that keep your suede soft, clean, and looking vibrant.",
  },
  {
    q: "Is pickup available?",
    a: "Absolutely. We offer free doorstep pick-up and delivery within our service area, so you never have to leave your home to get your shoes cleaned.",
  },
  {
    q: "Do you provide warranty?",
    a: "Every service comes with our satisfaction warranty. If you're not happy with the result, we'll re-clean your shoes free of charge.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto w-full max-w-3xl px-5 py-20 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything you need to know about our shoe care services."
      />

      <div className="mt-12 flex flex-col gap-4">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.q} direction="up" delay={i * 0.05}>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-primary">
                    {faq.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-secondary text-secondary-foreground" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-5 leading-relaxed text-muted-foreground">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
