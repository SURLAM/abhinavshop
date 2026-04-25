"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Leaf, Microscope } from "lucide-react";
import Link from "next/link";
const TEAM = [
  {
    name: "Abhinav Sterling",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3000&auto=format&fit=crop",
    bio: "Visionary strategist behind the curated wellness experience."
  },
  {
    name: "Elena Vance",
    role: "Head of Product Formulation",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=3000&auto=format&fit=crop",
    bio: "Leading our research in high-performance botanical extracts."
  }
];

export default function AboutPage() {
  return (
    <div className="bg-[#050505] min-h-screen w-full selection:bg-luxury-gold selection:text-black">
      
      {/* SECTION 1: THE CINEMATIC REVEAL */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1700225195169-37c331839340?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Luxury Wellness"
            className="w-full h-full object-cover grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050505]" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-luxury-gold tracking-[0.8em] uppercase text-[10px] font-bold mb-6"
          >
            The Heritage
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-serif text-6xl md:text-8xl text-white italic font-light tracking-tight"
          >
            Defining Purity.
          </motion.h1>
        </div>
      </section>

      {/* SECTION 2: THE FOUNDATION */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-luxury-gold tracking-[0.4em] uppercase text-[11px] font-bold">Our Philosophy</h2>
            <p className="font-serif text-3xl md:text-4xl text-white leading-relaxed font-light italic">
              "We believe wellness is a bespoke ritual, not a routine."
            </p>
            <p className="text-gray-400 text-lg font-light leading-loose max-w-md">
              From our cold-pressed oils to elite performance proteins, every product in our boutique 
              is a masterpiece of scientific precision and botanical artistry.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-3">
                <Leaf size={20} className="text-luxury-gold-light" strokeWidth={1} />
                <h4 className="text-white text-[10px] tracking-widest uppercase font-bold">Bio-Active</h4>
              </div>
              <div className="space-y-3">
                <Microscope size={20} className="text-luxury-gold-light" strokeWidth={1} />
                <h4 className="text-white text-[10px] tracking-widest uppercase font-bold">Tested Purity</h4>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] bg-[#0d0d0d] p-4 border border-white/5 shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1659849779999-220b4cd2d230?q=80&w=1956&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              className="w-full h-full object-cover  hover:grayscale-0 transition-all duration-1000"
              alt="Artisanal Product Detail"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: THE ATELIER TEAM */}
      <section className="bg-[#080808] py-32 border-t border-white/5 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-luxury-gold tracking-[0.6em] uppercase text-[10px] font-bold block mb-4">The Atelier</span>
            <h3 className="font-serif text-5xl text-white italic font-light">The Minds Behind the Curation</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
            {TEAM.map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-8 grayscale hover:grayscale-0 transition-all duration-1000 border border-white/5">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s]"
                  />
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-6">
                  <div>
                    <h4 className="text-white text-2xl font-serif mb-2">{member.name}</h4>
                    <p className="text-luxury-gold tracking-[0.3em] uppercase text-[9px] font-bold">{member.role}</p>
                  </div>
                  <p className="text-gray-500 text-[10px] max-w-[180px] font-light leading-relaxed text-right italic">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE CLOSING CTA */}
      <section className="py-40 text-center px-8 bg-gradient-to-t from-luxury-gold/5 to-transparent">
        <div className="max-w-2xl mx-auto space-y-12">
          <Award size={40} className="mx-auto text-luxury-gold/40" strokeWidth={0.5} />
          <h2 className="font-serif text-4xl text-white leading-tight font-light italic">
            Join the inner circle of Elite Wellness.
          </h2>
          <Link href="/ourproduct" className="block w-fit mx-auto">
  <button className="group relative px-12 py-5 bg-white text-black text-[10px] tracking-[0.5em] font-bold uppercase transition-all duration-700 hover:bg-luxury-gold hover:text-white overflow-hidden shadow-2xl">
    <span className="relative z-10 flex items-center gap-4">
      Explore Our Essentials <ArrowUpRight size={14} />
    </span>
    <div className="absolute inset-0 bg-luxury-gold translate-y-full transition-transform duration-700 group-hover:translate-y-0" />
  </button>
</Link>
        </div>
      </section>

    </div>
  );
}