"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-luxury-black flex items-center justify-center p-6 md:p-12">
      {/* BACKGROUND DECOR */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-luxury-gold/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-[120px]" />
      </div>

      {/* THE CONTACT ATELIER CONTAINER */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-6xl bg-[#0a0a0a] border border-white/[0.03] shadow-[0_50px_100px_rgba(0,0,0,0.7)] flex flex-col md:flex-row overflow-hidden"
      >
        
        {/* LEFT SIDE: THE ATELIER (INFO) */}
        <div className="md:w-2/5 bg-[#0d0d0d] p-12 lg:p-20 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/[0.03]">
          <div>
            <span className="text-luxury-gold tracking-[0.6em] uppercase text-[9px] font-bold block mb-6">
              Connect With Us
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl text-white leading-tight mb-12">
              The <span className="italic text-luxury-gold-light font-light">Atelier</span> of Care
            </h1>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:border-luxury-gold transition-colors duration-500">
                   <Phone size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors" />
                </div>
                <div>
                  <p className="text-[8px] tracking-[0.3em] uppercase text-white/30 mb-1">Direct Dial</p>
                  <p className="text-white font-light tracking-widest text-sm">+1 (234) 567-8910</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:border-luxury-gold transition-colors duration-500">
                   <Mail size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors" />
                </div>
                <div>
                  <p className="text-[8px] tracking-[0.3em] uppercase text-white/30 mb-1">Private Email</p>
                  <p className="text-white font-light tracking-widest text-sm ">info@example.ca</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:border-luxury-gold transition-colors duration-500">
                   <Globe size={16} className="text-luxury-gold/50 group-hover:text-luxury-gold transition-colors" />
                </div>
                <div>
                  <p className="text-[8px] tracking-[0.3em] uppercase text-white/30 mb-1">Digital Presence</p>
                  <p className="text-white font-light tracking-widest text-sm">www.example.ca</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 flex items-center gap-4 text-white/20">
            <MapPin size={14} strokeWidth={1} />
            <p className="text-[10px] tracking-[0.3em] uppercase">Vancouver, BC</p>
          </div>
        </div>

        {/* RIGHT SIDE: THE STUDIO (FORM) */}
        <div className="md:w-3/5 p-12 lg:p-20">
          <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
            
            {/* NAME GROUP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group flex flex-col space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold transition-colors">First Name</label>
                <input type="text" placeholder="My First Name " className="bg-transparent border-b border-white/10 py-3 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm" />
              </div>
              <div className="group flex flex-col space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold transition-colors">Last Name</label>
                <input type="text" placeholder="My Last Name" className="bg-transparent border-b border-white/10 py-3 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm" />
              </div>
            </div>

            {/* CONTACT GROUP */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group flex flex-col space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold transition-colors">Email Address</label>
                <input type="email" placeholder="example@example.com" className="bg-transparent border-b border-white/10 py-3 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm" />
              </div>
              <div className="group flex flex-col space-y-3">
                <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold transition-colors">Phone</label>
                <input type="tel" placeholder="+1 (604) 000-0000" className="bg-transparent border-b border-white/10 py-3 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm" />
              </div>
            </div>

            {/* ADDRESS FIELD */}
            <div className="group flex flex-col space-y-3">
              <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold transition-colors">Service Location</label>
              <input type="text" placeholder="123 Street Vancouver B.C.Canada" className="bg-transparent border-b border-white/10 py-3 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm" />
            </div>

            {/* MESSAGE BOX */}
            <div className="group flex flex-col space-y-3 pt-4">
              <label className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-focus-within:text-luxury-gold">Your Message</label>
              <textarea 
                rows={4} 
                placeholder="Describe your requirements..."
                className="bg-transparent border border-white/10 p-6 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 resize-none text-sm leading-relaxed" 
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-6">
              <button className="group relative w-full py-6 bg-white text-black text-[10px] font-bold tracking-[0.6em] uppercase flex items-center justify-center gap-4 hover:bg-luxury-gold hover:text-white transition-all duration-700 shadow-2xl">
                Submit Inquiry 
                <Send size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
              </button>
            </div>

          </form>
        </div>

      </motion.div>
    </div>
  );
}