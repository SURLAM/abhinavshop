"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, ScrollText } from "lucide-react";

const TERMS_DATA = [
  {
    id: "01",
    title: "DIGITAL PROTOCOL",
    content: "BY ACCESSING OUR ONLINE ATELIER, YOU AGREE TO ADHERE TO THE EXCLUSIVE STANDARDS OF THE ABHINAV BRAND. WE RESERVE THE RIGHT TO RESTRICT ACCESS TO ENSURE THE SECURITY AND INTEGRITY OF OUR GLOBAL CLIENT NETWORK."
  },
  {
    id: "02",
    title: "BOTANICAL AUTHENTICITY",
    content: "EVERY PRODUCT IS FORMULATED WITH COLD-PRESSED ARTISANAL EXTRACTS. NATURAL SEDIMENT OR COLOR SHIFTS ARE INDICATORS OF BIOLOGICAL PURITY AND ORGANIC COMPOSITION. THESE ARE NOT DEFECTS BUT MARKS OF EXCELLENCE."
  },
  {
    id: "03",
    title: "LOGISTICS & CARE",
    content: "SHIPPING IS EXECUTED VIA WHITE-GLOVE COURIERS WITHIN 48 HOURS. WE ARE NOT LIABLE FOR DELAYS CAUSED BY GLOBAL CUSTOMS PROTOCOLS, THOUGH OUR CONCIERGE TEAM WILL MONITOR EVERY TRANSIT PHASE."
  },
  {
    id: "04",
    title: "HYGIENE & SEAL INTEGRITY",
    content: "TO MAINTAIN UNCOMPROMISED SAFETY, RETURNS ARE NOT PERMITTED ONCE THE TAMPER-EVIDENT SEAL HAS BEEN BREACHED. ALL ELIGIBLE RETURNS MUST BE INITIATED WITHIN 7 DAYS OF ARRIVAL IN ORIGINAL PACKAGING."
  },
  {
    id: "05",
    title: "INTELLECTUAL ASSETS",
    content: "ALL VISUALS, CODE ARCHITECTURE, AND FORMULATIONS ARE PROTECTED ASSETS. REPRODUCTION OF ANY ELEMENT WITHOUT WRITTEN AUTHORIZATION FROM THE FOUNDER IS SUBJECT TO LEGAL RECOURSE."
  },
  {
    id: "06",
    title: "ENCRYPTED PRIVACY",
    content: "WE OPERATE A ZERO-DATA SHARING POLICY. YOUR INFORMATION IS STORED WITHIN A SECURE CLOUD INFRASTRUCTURE, ACCESSIBLE ONLY FOR THE PURPOSE OF FULFILLING YOUR SPECIFIC WELLNESS INQUIRIES."
  },
  {
    id: "07",
    title: "PROFESSIONAL ADVISORY",
    content: "OUR PRODUCTS ARE CRAFTED FOR PERFORMANCE. WE ADVISE ALL CLIENTS TO CONSULT WITH A LICENSED HEALTH PROFESSIONAL TO ENSURE PRODUCT COMPATIBILITY WITH THEIR SPECIFIC BIOLOGICAL REQUIREMENTS."
  }
];

function AccordionItem({ item, isOpen, toggle }) {
  return (
    <div className="border-b border-white/[0.04]">
      <button
        onClick={toggle}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-12">
          <span className="text-[9px] font-bold tracking-[0.6em] text-white/20 group-hover:text-luxury-gold transition-colors duration-700">
            {item.id}
          </span>
          <h3 className="text-[11px] font-bold tracking-[0.5em] text-white/70 group-hover:text-white transition-all duration-700">
            {item.title}
          </h3>
        </div>
        
        <div className="relative w-4 h-4 flex items-center justify-center">
          <span className="absolute w-3 h-[1px] bg-white/20 group-hover:bg-luxury-gold transition-colors duration-500" />
          <motion.span 
            initial={false}
            animate={{ rotate: isOpen ? 0 : 90 }}
            className="absolute w-3 h-[1px] bg-white/20 group-hover:bg-luxury-gold transition-colors duration-500"
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pl-[76px] pr-12 text-[11px] text-white/40 leading-loose tracking-[0.2em] max-w-3xl uppercase font-medium">
              {item.content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TermsPage() {
  const [openId, setOpenId] = useState("01");

  return (
    <div className="bg-[#030303] min-h-screen w-full pt-48 pb-24 px-8 flex flex-col items-center selection:bg-luxury-gold selection:text-black">
      
      {/* HEADER: ULTRA-MINIMAL */}
      <div className="w-full max-w-4xl mb-32 space-y-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-[1px] w-8 bg-luxury-gold" />
          <span className="text-luxury-gold tracking-[0.8em] uppercase text-[9px] font-bold">
            Legal Framework
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white text-3xl md:text-4xl tracking-[0.3em] font-light uppercase"
        >
          Terms Of <span className="font-bold">Governance.</span>
        </motion.h1>
      </div>

      {/* THE STUDIO GRID */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* LEFT: SIDEBAR INFO */}
        <div className="lg:col-span-4 space-y-12">
          <div className="space-y-4">
            <p className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-bold">Last Updated</p>
            <p className="text-[11px] tracking-[0.2em] text-white/60 uppercase">April 24, 2026</p>
          </div>
          <div className="space-y-4">
            <p className="text-[9px] tracking-[0.5em] text-white/20 uppercase font-bold">Jurisdiction</p>
            <p className="text-[11px] tracking-[0.2em] text-white/60 uppercase">British Columbia, CA</p>
          </div>
          <div className="pt-8 flex flex-col gap-6">
            <div className="flex items-center gap-4 group">
               <Shield size={14} className="text-luxury-gold/30 group-hover:text-luxury-gold transition-colors" />
               <span className="text-[8px] tracking-[0.4em] text-white/40 uppercase">Verified Purity</span>
            </div>
            <div className="flex items-center gap-4 group">
               <Lock size={14} className="text-luxury-gold/30 group-hover:text-luxury-gold transition-colors" />
               <span className="text-[8px] tracking-[0.4em] text-white/40 uppercase">Encrypted Vault</span>
            </div>
          </div>
        </div>

        {/* RIGHT: ACCORDION BODY */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-8 border-t border-white/5"
        >
          {TERMS_DATA.map((item) => (
            <AccordionItem 
              key={item.id} 
              item={item} 
              isOpen={openId === item.id}
              toggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </motion.div>
      </div>

      {/* DECORATIVE FOOTER ELEMENT */}
      <div className="mt-40 opacity-10 flex flex-col items-center space-y-8">
        <ScrollText size={30} strokeWidth={0.5} className="text-white" />
        <div className="h-32 w-[1px] bg-gradient-to-b from-white to-transparent" />
      </div>

    </div>
  );
}