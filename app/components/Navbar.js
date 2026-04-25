"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X, Heart } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "HOME", href: "/" },
    { name: "PRODUCT", href: "/ourproduct" },
    { name: "ABOUT US", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-1000 ease-in-out ${
      isScrolled 
        ? "py-5 bg-black/80 backdrop-blur-xl border-b border-white/5" 
        : "py-10 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 flex items-center justify-between">
        
        {/* LEFT: BRAND IDENTITY */}
        <Link href="/" className="flex flex-col group">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-baseline"
          >
            <h1 className="font-serif text-xl md:text-2xl tracking-[0.2em] text-white uppercase transition-colors duration-500 group-hover:text-luxury-gold">
              Abhinav<span className="text-luxury-gold italic">SHOP</span>
            </h1>
          </motion.div>
          <span className="text-[7px] tracking-[0.6em] uppercase text-luxury-gold/60 mt-1 font-medium transition-all duration-700 group-hover:tracking-[0.8em]">
            Bespoke Wellness
          </span>
        </Link>

        {/* RIGHT: NAVIGATION & UTILS */}
        <div className="flex items-center gap-12">
          
          {/* Desktop Menu Items */}
          <div className="hidden lg:flex gap-10 text-[9px] tracking-[0.4em] uppercase font-bold">
            {menuItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className="relative text-white/50 hover:text-white transition-all duration-500 group"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          
        </div>
      </div>

      {/* MOBILE OVERLAY: FULL SCREEN MINIMALISM */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-screen bg-black z-[-1] flex flex-col items-center justify-center space-y-12 lg:hidden"
          >
            {menuItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  href={item.href} 
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-5xl text-white font-light italic hover:text-luxury-gold transition-all"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            
            <div className="pt-10 flex gap-8 text-white/30">
               <Search size={20} />
               <Heart size={20} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}