"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1758788390320-16e1f280cf49?q=80&w=2360&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Luxury Oil/Glass Bottle
    tag: "Essence of Calm",
    title: "Organic",
    subtitle: "Massage Oils",
    description: "Cold-pressed, artisanal blends designed to melt away tension and restore the soul's equilibrium.",
    link: "/ourproduct"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1633793565852-04e2a1482614?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Clean, Minimal Hygiene/Soap
    tag: "Purity Redefined",
    title: "Elite",
    subtitle: "Hygiene Care",
    description: "Bespoke hygiene essentials crafted with botanical extracts for the most discerning skin types.",
    link: "/ourproduct"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1693996045369-781799bbaea0?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Premium Protein/Superfood
    tag: "Internal Vitality",
    title: "Precision",
    subtitle: "Super Foods.",
    description: "High-performance proteins and nutritional mastery to fuel your peak physical potential.",
    link: "/ourproduct"
  }
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 7000); // 7 seconds for a relaxed luxury feel
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* 1. CINEMATIC BACKGROUND TRANSITION */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={SLIDES[index].image}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
            <img 
              src={SLIDES[index].image} 
              alt={SLIDES[index].subtitle}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. TEXT & CTA ATELIER */}
      <div className="container mx-auto px-8 z-20 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-luxury-gold tracking-[0.7em] uppercase text-[10px] md:text-xs mb-8 block font-semibold">
              {SLIDES[index].tag}
            </span>
            
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-12 leading-tight text-white tracking-tight">
              {SLIDES[index].title} <br /> 
              <span className="italic font-light text-luxury-gold-light">
                {SLIDES[index].subtitle}
              </span>
            </h1>

            <p className="max-w-xl mx-auto text-gray-400 mb-14 text-sm md:text-lg font-light leading-relaxed tracking-wide italic">
              {SLIDES[index].description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
              {/* Primary Action */}
              <Link href={SLIDES[index].link}>
                <button className="group relative px-14 py-6 bg-white text-black text-[10px] tracking-[0.5em] font-bold transition-all duration-700 hover:bg-luxury-gold hover:text-white overflow-hidden shadow-2xl">
                  <span className="relative z-10">EXPLORE COLLECTION</span>
                  <div className="absolute inset-0 bg-luxury-gold translate-y-full transition-transform duration-700 group-hover:translate-y-0" />
                </button>
              </Link>

              {/* Secondary Action */}
              <Link href="/contact" className="group flex items-center gap-4 text-white/80 text-[10px] tracking-[0.5em] font-bold hover:text-luxury-gold transition-all">
                CONTACT CONCIERGE 
                <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform duration-500 text-luxury-gold" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. MINIMALIST PROGRESS INDICATORS */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="group py-4 focus:outline-none"
          >
            <div className={`h-[1px] transition-all duration-1000 ${i === index ? "w-16 bg-luxury-gold shadow-[0_0_10px_rgba(197,160,89,0.5)]" : "w-6 bg-white/20 group-hover:bg-white/40"}`} />
          </button>
        ))}
      </div>

      {/* 4. SIDE DECOR (VERTICAL TEXT) */}
      <div className="absolute left-12 bottom-12 hidden xl:block z-20">
        <p className="text-[8px] tracking-[0.8em] text-white/20 uppercase vertical-text transform rotate-180" style={{ writingMode: 'vertical-rl' }}>
          Est. 2026 — British Columbia
        </p>
      </div>

    </section>
  );
}