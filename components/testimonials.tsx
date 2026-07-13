"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Andra Wijaya",
    role: "Sneakerhead",
    initials: "AW",
    comment:
      "My white sneakers looked brand new after their deep cleaning. The pickup and delivery made it effortless. Absolutely worth it!",
  },
  {
    name: "Sarah Putri",
    role: "Fashion Enthusiast",
    initials: "SP",
    comment:
      "I was nervous about my suede boots but FootComfy handled them perfectly. Super professional and friendly team.",
  },
  {
    name: "Rizky Pratama",
    role: "Business Owner",
    initials: "RP",
    comment:
      "The unyellowing service brought my old midsoles back to life. Incredible results and honest pricing. Highly recommend.",
  },
  {
    name: "Maya Anggraini",
    role: "Student",
    initials: "MA",
    comment:
      "Fast, affordable, and the repaint on my favorite pair looks amazing. FootComfy is now my go-to for shoe care.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto w-full max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by shoe owners"
          description="Don't just take our word for it — hear from our happy customers."
        />

        <div className="relative mt-14">
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm md:p-12">
            <Quote className="h-10 w-10 text-secondary/30" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mt-4 flex items-center gap-1 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-xl leading-relaxed text-primary text-pretty">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {t.initials}
                  </span>
                  <div>
                    <p className="font-bold text-primary">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary transition-colors hover:bg-muted"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-secondary" : "w-2.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary transition-colors hover:bg-muted"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
