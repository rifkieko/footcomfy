"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const items = [
  { src: "/images/after-1.png", label: "White Sneaker Restoration", tag: "Deep Cleaning" },
  { src: "/images/gallery-suede.png", label: "Suede Refresh", tag: "Suede Cleaning" },
  { src: "/images/gallery-leather.png", label: "Leather Revival", tag: "Leather Care" },
  { src: "/images/gallery-repaint.png", label: "Custom Repaint", tag: "Repaint" },
  { src: "/images/before-1.png", label: "Before Treatment", tag: "Before" },
  { src: "/images/hero-sneakers.png", label: "Premium Finish", tag: "Premium" },
];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Gallery"
        title="Before & after results"
        description="Real shoes, real transformations. Tap any image to see it up close."
      />

      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.label} direction="scale" delay={(i % 3) * 0.06}>
            <button
              type="button"
              onClick={() => setActive(item.src)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              aria-label={`View ${item.label}`}
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/40" />
              <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                {item.tag}
              </span>
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/80 p-5 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              aria-label="Close image"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-card text-primary shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              <Image
                src={active}
                alt="Gallery preview"
                fill
                sizes="90vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
