"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";

// Custom SVG Icons to avoid library conflicts
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    boutique: [
      { name: "Vitality", href: "/" },
      { name: "Recovery", href: "/" },
      { name: "Precision", href: "/" },
      { name: "Editorial", href: "/" },
    ],
    concierge: [
      { name: "Private Inquiry", href: "/contact" },
      { name: "Shipping Policy", href: "/" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy", href: "/" },
    ]
  };

  return (
    <footer className="bg-[#050505] pt-32 pb-12 border-t border-white/[0.03] selection:bg-luxury-gold selection:text-black">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* COLUMN 1: BRAND IDENTITY */}
          <div className="space-y-8">
            <Link href="/" className="flex flex-col group w-fit">
              <h2 className="font-serif text-2xl tracking-[0.2em] text-white uppercase transition-colors duration-500 group-hover:text-luxury-gold">
                Abhinav<span className="text-luxury-gold italic">SHOP</span>
              </h2>
              <span className="text-[7px] tracking-[0.6em] uppercase text-luxury-gold/60 mt-1 font-medium transition-all duration-700 group-hover:tracking-[0.8em]">
                Bespoke Wellness Boutique
              </span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed tracking-wide font-light max-w-xs">
              Curating the world's finest wellness essentials. From recovery to vitality, 
              we provide a sanctuary for the discerning individual.
            </p>
            
            <div className="flex gap-6 pt-4">
              <a href="#" className="text-white/60 hover:text-luxury-gold transition-all duration-500 transform hover:-translate-y-1">
                <InstagramIcon />
              </a>
              <a href="#" className="text-white/60 hover:text-luxury-gold transition-all duration-500 transform hover:-translate-y-1">
                <LinkedinIcon />
              </a>
              <a href="#" className="text-white/60 hover:text-luxury-gold transition-all duration-500 transform hover:-translate-y-1">
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div>
            <h4 className="text-white text-[9px] tracking-[0.4em] uppercase font-bold mb-10">Boutique</h4>
            <ul className="space-y-5">
              {footerLinks.boutique.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="group flex items-center gap-2 text-gray-500 text-[10px] tracking-widest hover:text-white transition-colors duration-300 uppercase">
                    {link.name}
                    <ArrowUpRight size={10} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-luxury-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICE */}
          <div>
            <h4 className="text-white text-[9px] tracking-[0.4em] uppercase font-bold mb-10">Concierge</h4>
            <ul className="space-y-5">
              {footerLinks.concierge.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 text-[10px] tracking-widest hover:text-white transition-colors duration-300 uppercase">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT ATELIER */}
          <div className="space-y-8">
            <h4 className="text-white text-[9px] tracking-[0.4em] uppercase font-bold mb-10">The Atelier</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <MapPin size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors shrink-0 mt-0.5" strokeWidth={1} />
                <p className="text-gray-500 text-[10px] leading-relaxed tracking-wider font-light group-hover:text-gray-300 transition-colors">
                  Abhinav Shop HQ<br />
                  VANCOUVER, BC <br />
                  Canada
                </p>
              </div>
              <div className="flex items-center gap-4 group">
                <Phone size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors shrink-0" strokeWidth={1} />
                <p className="text-gray-500 text-[10px] tracking-widest group-hover:text-gray-300 transition-colors">+1 (234) 5675-8910</p>
              </div>
              <div className="flex items-center gap-4 group">
                <Mail size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors shrink-0" strokeWidth={1} />
                <p className="text-gray-500 text-[10px] tracking-widest uppercase group-hover:text-gray-300 transition-colors">info@myshop.ca</p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="pt-12 border-t border-white/[0.05] flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-600 text-[8px] tracking-[0.4em] uppercase">
            © {currentYear} ABHINAV SHOP. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8 text-gray-600 text-[8px] tracking-[0.4em] uppercase">
             <span className="hover:text-luxury-gold cursor-pointer transition-colors">Responsible Sourcing</span>
             <span className="hover:text-luxury-gold cursor-pointer transition-colors">British Columbia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}