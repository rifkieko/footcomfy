"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, MessageCircle, ArrowRight, ShieldCheck, Truck, Users } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const floatingCards = [
  { icon: Users, label: "5000+ Pelanggan Puas", className: "left-4 top-8" },
  { icon: ShieldCheck, label: "Cuci 100% Aman", className: "right-4 top-1/2" },
  { icon: Truck, label: "Bisa Express Sehari", className: "left-6 bottom-8" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-muted/60 to-background pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="flex flex-col items-start">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-primary shadow-sm"
          >
            <Star className="h-4 w-4 fill-accent text-accent" />
            Jasa Cuci Sepatu Premium
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-primary text-balance sm:text-5xl lg:text-6xl"
          >
            Dari Kotor ke Kinclong, Bareng FootComfy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Jasa cuci sepatu profesional untuk sneakers, suede, kulit, sandal,
            dan flatshoes. Dikerjakan dengan teknik yang aman supaya sepatumu
            kembali bersih dan segar seperti baru.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-sm transition-transform hover:scale-[1.03] hover:bg-accent/90"
            >
              <MessageCircle className="h-5 w-5" />
              Order via WhatsApp
            </a>
            <a
              href="#pricing"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-base font-semibold text-primary transition-colors hover:bg-muted"
            >
              Lihat Harga
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-semibold text-muted-foreground"
                >
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-muted-foreground">
                Rating 4.9/5 dari 5000+ pelanggan
              </p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
            <Image
              src="/images/hero-sneakers.png"
              alt="Freshly cleaned premium white sneakers"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {floatingCards.map((card) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className={`absolute ${card.className} flex items-center gap-2 rounded-2xl border border-border bg-card/95 px-4 py-2.5 shadow-lg backdrop-blur`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <card.icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-primary sm:text-sm">
                {card.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
