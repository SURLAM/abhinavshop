"use client";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/constants/products";
import Link from "next/link"; // 1. Important: Import the Link component

export default function ProductGrid() {
  return (
    <section className="bg-luxury-black py-32 px-6 lg:px-24">
      <div className="container mx-auto">
        
        {/* Minimalist Header */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-luxury-gold tracking-[0.5em] uppercase text-[9px] mb-4 block"
          >
            The 2026 Curated Edit
          </motion.span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight">
            Exquisite <span className="italic font-light text-luxury-gold-light">Wellness</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold/30 mx-auto mt-8" />
        </div>

        {/* 3-Column Symmetrical Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              {/* 2. Wrap the card in a Link. href must match your folder name /product/[id] */}
              <Link href={`/product/${product.id}`} className="block">
                
                {/* Product Card with Seamless Black Fit */}
                <div className="relative aspect-square bg-luxury-black border border-white/15 overflow-hidden flex rounded-sm items-center justify-center p-12 transition-colors duration-500 group-hover:border-luxury-gold/50 cursor-pointer">
                  
                  {/* Product Image */}
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transition-all duration-700"
                  />
                  
                  {/* Subtle Hover Overlay */}
                  <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                     <span className="text-[9px] tracking-[0.3em] text-luxury-gold-light uppercase border-b border-white/70 pb-1">
                       View Details
                     </span>
                  </div>
                </div>

                {/* Refined Text Info */}
                <div className="mt-8 text-center">
                  <p className="text-luxury-gold/60 text-[8px] tracking-[0.4em] uppercase mb-2">
                    {product.category}
                  </p>
                  <h3 className="font-serif text-lg text-white group-hover:text-luxury-gold transition-colors duration-300 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-center gap-3">
                    <span className="h-[1px] w-4 bg-white/10" />
                    <p className="text-luxury-gold-light font-light text-sm tracking-widest">
                      {product.price}
                    </p>
                    <span className="h-[1px] w-4 bg-white/10" />
                  </div>
                </div>

              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}