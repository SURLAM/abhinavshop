"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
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
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-1000 ease-in-out ${
      isScrolled 
        ? "py-5 bg-black/90 backdrop-blur-xl border-b border-white/[0.05]" 
        : "py-10 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex flex-col group z-[110]">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-baseline"
          >
            <h1 className="font-serif text-xl md:text-2xl tracking-[0.2em] text-white uppercase transition-colors duration-500 group-hover:text-luxury-gold">
              Abhinav<span className="text-luxury-gold font-bold ml-1">SHOP</span>
            </h1>
          </motion.div>
          <span className="text-[7px] tracking-[0.6em] uppercase text-luxury-gold/60 mt-1 font-bold transition-all duration-700 group-hover:tracking-[0.8em]">
            Bespoke Wellness
          </span>
        </Link>

        {/* RIGHT: NAVIGATION */}
        <div className="flex items-center">
          
          {/* Desktop Links */}
          <div className="hidden lg:flex gap-12 text-[9px] tracking-[0.4em] uppercase font-bold">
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

          {/* MOBILE TOGGLE - Only visible on small screens */}
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white z-[110] p-2 transition-transform active:scale-90"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 w-full h-screen bg-black z-[105] flex flex-col items-center justify-center space-y-12 lg:hidden"
          >
            {/* Minimalist Background Detail */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />
            
            {menuItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, ease: [0.19, 1, 0.22, 1] }}
              >
                <Link 
                  href={item.href} 
                  onClick={() => setMobileOpen(false)}
                  className="text-[12px] tracking-[0.7em] text-white/60 uppercase font-bold hover:text-white transition-all duration-500"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}