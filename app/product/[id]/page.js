// "use client";
// import { useState, use } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { PRODUCTS } from "@/constants/products";
// import { ShieldCheck, Globe, ArrowLeft, X, Send, Phone } from "lucide-react";
// import Link from "next/link";

// // --- REFINED COMPONENT: LUXURY INQUIRY DRAWER ---
// function InquiryForm({ isOpen, onClose, productName }) {
//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] cursor-crosshair"
//           />
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ type: "spring", damping: 30, stiffness: 100 }}
//             className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#080808] border-l border-white/5 z-[200] p-12 md:p-20 flex flex-col shadow-2xl"
//           >
//             <div className="flex justify-between items-start mb-16">
//               <div>
//                 <span className="text-luxury-gold tracking-[0.5em] uppercase text-[9px] font-bold block mb-3">Concierge Service</span>
//                 <h2 className="font-serif text-4xl text-white italic font-light">Bespoke Inquiry</h2>
//               </div>
//               <button onClick={onClose} className="text-white/40 hover:text-white transition-colors p-2">
//                 <X size={28} strokeWidth={1} />
//               </button>
//             </div>

//             <form className="space-y-10 flex-grow overflow-y-auto pr-4 scrollbar-hide" onSubmit={(e) => e.preventDefault()}>
//               <div className="space-y-2 pb-6 border-b border-white/5">
//                  <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Inquiry Reference:</p>
//                  <p className="text-luxury-gold-light italic font-serif text-xl">{productName}</p>
//               </div>

//               <div className="space-y-8">
//                 {[
//                   { label: "Full Name", type: "text", placeholder: "e.g. Your Full Name " },
//                   { label: "Email Address", type: "email", placeholder: "example@example.com" },
//                   { label: "Phone Number", type: "tel", placeholder: "+1 (234) 567-8910" },
//                 ].map((field) => (
//                   <div key={field.label} className="group flex flex-col space-y-3">
//                     <label className="text-[9px] tracking-[0.4em] uppercase text-white/70 group-focus-within:text-luxury-gold transition-colors duration-500">{field.label}</label>
//                     <input 
//                       type={field.type}
//                       placeholder={field.placeholder}
//                       className="bg-transparent border-b border-white/15 py-4 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm"
//                     />
//                   </div>
//                 ))}

//                 <div className="group flex flex-col space-y-4 pt-4">
//                   <label className="text-[9px] tracking-[0.4em] uppercase text-white/70 group-focus-within:text-luxury-gold">Message</label>
//                   <textarea 
//                     rows={3} 
//                     placeholder="Tell us about your specific requirements..."
//                     className="bg-transparent border border-white/10 p-5 text-white font-light placeholder:text-white/30 focus:outline-none focus:border-luxury-gold transition-all duration-700 resize-none text-sm" 
//                   />
//                 </div>
//               </div>

//               <div className="pt-6">
//                 <button className="group w-full py-6 bg-white text-black text-[10px] font-bold tracking-[0.6em] uppercase flex items-center justify-center gap-4 hover:bg-luxury-gold hover:text-white transition-all duration-700">
//                   Submit Request <Send size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
//                 </button>
//                 <p className="text-[8px] text-center text-white/40 tracking-[0.4em] uppercase mt-10">Our specialists respond within 24 hours.</p>
//               </div>
//             </form>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// }

// // --- MAIN PRODUCT DETAIL PAGE ---
// export default function ProductDetail({ params }) {
//   const unwrappedParams = use(params);
//   const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  
//   const product = PRODUCTS.find((p) => p.id.toString() === unwrappedParams.id) || PRODUCTS[0];
//   const related = PRODUCTS.filter((p) => p.id.toString() !== unwrappedParams.id);

//   return (
//     <div className="bg-luxury-black min-h-screen w-full flex items-center justify-center p-4 md:p-12 lg:py-20 selection:bg-luxury-gold selection:text-black">
      
//       <InquiryForm isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} productName={product.name} />

//       {/* BACK TO COLLECTION */}
//       <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="fixed top-12 left-12 z-50 hidden lg:block">
//         <Link href="/" className="group flex items-center gap-4 text-[10px] tracking-[0.4em] text-white/40 hover:text-luxury-gold transition-all">
//           <ArrowLeft size={16} strokeWidth={1} className="group-hover:-translate-x-2 transition-transform" />
//           BACK TO COLLECTION
//         </Link>
//       </motion.div>

//       {/* MAIN CONTENT CARD */}
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.98, y: 30 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
//         className="relative w-full max-w-6xl bg-[#0a0a0a] border border-white/[0.03] shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
//       >
//         <div className="flex flex-col md:flex-row">
//           {/* IMAGE SIDE */}
//           <div className="md:w-1/2 bg-[#0d0d0d] flex items-center justify-center p-12 md:p-20 relative overflow-hidden group">
//             <div className="absolute w-72 h-72 bg-luxury-gold/5 rounded-full blur-[100px]" />
//             <motion.img
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.4, duration: 1.5 }}
//               src={product.image}
//               alt={product.name}
//               className="relative z-10 w-full h-auto max-h-[450px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)] transition-transform duration-1000 group-hover:scale-105"
//             />
//           </div>

//           {/* TEXT SIDE */}
//           <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/[0.05]">
//             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
//               <span className="text-luxury-gold tracking-[0.6em] uppercase text-[9px] font-bold mb-6 block">{product.category}</span>
//               <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-8">
//                 {product.name.split(' ').map((word, i) => (
//                   <span key={i} className={i % 2 !== 0 ? "italic font-light text-luxury-gold-light" : ""}>{word} </span>
//                 ))}
//               </h1>
//               <p className="text-2xl font-light tracking-[0.2em] text-white/90 mb-12 border-b border-luxury-gold/20 inline-block pb-2">{product.price}</p>
//               <p className="text-gray-400 text-sm font-light leading-relaxed mb-12 max-w-sm">
//                 A masterpiece of wellness engineering. Our {product.name} is meticulously formulated for the discerning individual.
//               </p>
              
//               <div className="space-y-10">
//                 <button 
//                   onClick={() => setIsInquiryOpen(true)}
//                   className="group relative w-full py-6 bg-white text-black text-[10px] font-bold tracking-[0.5em] uppercase overflow-hidden transition-all duration-500 hover:bg-luxury-gold hover:text-white"
//                 >
//                   INQUIRY NOW
//                 </button>
                
//                 <div className="flex justify-between border-t border-white/5 pt-8 text-[8px] tracking-[0.3em] uppercase text-gray-500">
//                   <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-luxury-gold"/> Certified Pure</span>
//                   <span className="flex items-center gap-2"><Globe size={14} className="text-luxury-gold"/> Global Logistics</span>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         {/* RELATED PRODUCTS MARQUEE */}
//         <div className="bg-[#080808] py-16 border-t border-white/5 overflow-hidden">
//           <h4 className="text-[9px] tracking-[0.6em] text-luxury-gold/50 uppercase font-bold mb-12 text-center">Items You Might Like</h4>
//           <div className="relative flex overflow-hidden">
//             <motion.div 
//               animate={{ x: ["0%", "-50%"] }} 
//               transition={{ ease: "linear", duration: 35, repeat: Infinity }} 
//               className="flex gap-14 whitespace-nowrap px-6"
//             >
//               {[...related, ...related].map((item, index) => (
//                 <Link key={index} href={`/product/${item.id}`}>
//                   <div className="w-48 group/item">
//                     <div className="aspect-square bg-[#0d0d0d] border border-white/[0.05] p-10 flex items-center justify-center transition-all duration-700 group-hover/item:border-luxury-gold/30">
//                       <img src={item.image} alt={item.name} className="w-full h-full object-contain grayscale group-hover/item:grayscale-0 transition-all duration-1000 scale-90 group-hover/item:scale-100" />
//                     </div>
//                     <div className="mt-6 text-center">
//                       <p className="text-[10px] text-white/80 font-serif truncate">{item.name}</p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </motion.div>
//             <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
//             <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }


"use client";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/constants/products";
import { ShieldCheck, Globe, ArrowLeft, X, Send } from "lucide-react";
import Link from "next/link";

// --- COMPONENT: LUXURY INQUIRY DRAWER ---
function InquiryForm({ isOpen, onClose, productName }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[400] cursor-crosshair"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 100 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#080808] border-l border-white/5 z-[500] p-10 md:p-16 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-start mb-16">
              <div>
                <span className="text-luxury-gold tracking-[0.5em] uppercase text-[9px] font-bold block mb-3">Bespoke Service</span>
                <h2 className="font-serif text-4xl text-white italic font-light">Product Inquiry</h2>
              </div>
              <button onClick={onClose} className="text-white/40 hover:text-white transition-colors p-2">
                <X size={28} strokeWidth={1} />
              </button>
            </div>

            <form className="space-y-10 flex-grow overflow-y-auto pr-4 scrollbar-hide" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2 pb-6 border-b border-white/5">
                 <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase font-bold">Reference Item:</p>
                 <p className="text-luxury-gold-light italic font-serif text-xl">{productName}</p>
              </div>

              <div className="space-y-8">
                {[
                  { label: "Client Name", type: "text", placeholder: "Your full name" },
                  { label: "Email Address", type: "email", placeholder: "example@luxury.com" },
                  { label: "Phone", type: "tel", placeholder: "+1 (604) 000-0000" },
                ].map((field) => (
                  <div key={field.label} className="group flex flex-col space-y-3">
                    <label className="text-[9px] tracking-[0.4em] uppercase text-white/50 group-focus-within:text-luxury-gold transition-colors duration-500">{field.label}</label>
                    <input 
                      type={field.type}
                      placeholder={field.placeholder}
                      className="bg-transparent border-b border-white/10 py-4 text-white font-light placeholder:text-white/10 focus:outline-none focus:border-luxury-gold transition-all duration-700 text-sm"
                    />
                  </div>
                ))}

                <div className="group flex flex-col space-y-4 pt-4">
                  <label className="text-[9px] tracking-[0.4em] uppercase text-white/50 group-focus-within:text-luxury-gold">Personal Requirements</label>
                  <textarea 
                    rows={3} 
                    placeholder="Tell us about your specific wellness needs..."
                    className="bg-transparent border border-white/5 p-5 text-white font-light placeholder:text-white/20 focus:outline-none focus:border-luxury-gold transition-all duration-700 resize-none text-sm" 
                  />
                </div>
              </div>

              <div className="pt-6 pb-12">
                <button className="group w-full py-6 bg-white text-black text-[10px] font-bold tracking-[0.6em] uppercase flex items-center justify-center gap-4 hover:bg-luxury-gold hover:text-white transition-all duration-700">
                  Send Inquiry <Send size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- MAIN PAGE COMPONENT ---
export default function ProductDetail({ params }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  
  // Robust ID Matching
  const product = PRODUCTS.find((p) => String(p.id) === String(unwrappedParams.id)) || PRODUCTS[0];
  const related = PRODUCTS.filter((p) => String(p.id) !== String(unwrappedParams.id));

  return (
    <div className="bg-[#050505] min-h-screen w-full flex items-center justify-center p-4 md:p-12 lg:py-24 selection:bg-luxury-gold selection:text-black relative">
      
      <InquiryForm isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} productName={product.name} />

      {/* 100% WORKING BACK TO COLLECTION BUTTON */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }} 
        animate={{ opacity: 1, x: 0 }} 
        className="fixed top-8 left-8 md:top-12 md:left-12 z-[300]"
      >
        <button 
          onClick={() => router.push("/")}
          className="group flex items-center gap-4 text-[10px] tracking-[0.5em] text-white/40 hover:text-luxury-gold transition-all cursor-pointer bg-black/40 backdrop-blur-md p-2 md:p-0 rounded-full"
        >
          <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group-hover:border-luxury-gold transition-colors duration-500">
            <ArrowLeft size={16} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="hidden md:block font-medium tracking-[0.4em]">BACK TO COLLECTION</span>
        </button>
      </motion.div>

      {/* MAIN CONTENT CARD */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl bg-[#0a0a0a] border border-white/[0.03] shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        <div className="flex flex-col md:flex-row min-h-[600px]">
          
          {/* IMAGE ATELIER */}
          <div className="md:w-1/2 bg-[#0d0d0d] flex items-center justify-center p-12 md:p-20 relative group">
            <div className="absolute w-80 h-80 bg-luxury-gold/5 rounded-full blur-[120px]" />
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1.5 }}
              src={product.image}
              alt={product.name}
              className="relative z-10 w-full h-auto max-h-[400px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] transition-transform duration-1000 group-hover:scale-105"
            />
          </div>

          {/* CONTENT STUDIO */}
          <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/[0.05]">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.5 }}
            >
              <span className="text-luxury-gold tracking-[0.7em] uppercase text-[9px] font-bold mb-8 block">
                {product.category || "Wellness Boutique"}
              </span>
              
              <h1 className="font-serif text-5xl md:text-6xl text-white leading-tight mb-8">
                {product.name.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 !== 0 ? "italic font-light text-luxury-gold-light" : ""}>{word} </span>
                ))}
              </h1>

              <div className="flex items-center gap-6 mb-12">
                <p className="text-3xl font-light tracking-tighter text-white/90">{product.price}</p>
                <div className="h-[1px] w-12 bg-luxury-gold/30" />
                <p className="text-[10px] tracking-[0.3em] text-luxury-gold/60 uppercase">Limited Edition</p>
              </div>

              <p className="text-gray-400 text-sm font-light leading-relaxed mb-16 max-w-sm italic">
                Artisanal quality meet scientific precision. This collection is curated for those who prioritize peak performance and internal sanctuary.
              </p>
              
              <div className="space-y-12">
                <button 
                  onClick={() => setIsInquiryOpen(true)}
                  className="group relative w-full py-7 bg-white text-black text-[11px] font-bold tracking-[0.6em] uppercase overflow-hidden transition-all duration-700 hover:bg-luxury-gold hover:text-white"
                >
                  <span className="relative z-10">RESERVE INQUIRY</span>
                  <div className="absolute inset-0 bg-luxury-gold translate-y-full transition-transform duration-700 group-hover:translate-y-0" />
                </button>
                
                <div className="flex justify-between items-center border-t border-white/5 pt-10">
                   <div className="flex items-center gap-3">
                     <ShieldCheck size={16} className="text-luxury-gold/50" strokeWidth={1} />
                     <span className="text-[8px] tracking-[0.3em] uppercase text-gray-500 font-medium">Bespoke Purity</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <Globe size={16} className="text-luxury-gold/50" strokeWidth={1} />
                     <span className="text-[8px] tracking-[0.3em] uppercase text-gray-500 font-medium">Global Concierge</span>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MARQUEE: RELATED ITEMS */}
        <div className="bg-[#080808] py-20 border-t border-white/5 overflow-hidden">
          <h4 className="text-[10px] tracking-[0.8em] text-white/20 uppercase font-bold mb-16 text-center">Complete the Experience</h4>
          <div className="relative flex overflow-hidden">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{ ease: "linear", duration: 40, repeat: Infinity }} 
              className="flex gap-16 whitespace-nowrap px-8"
            >
              {[...related, ...related].map((item, index) => (
                <Link key={index} href={`/product/${item.id}`} className="block">
                  <div className="w-56 group/item">
                    <div className="aspect-[4/5] bg-[#0d0d0d] border border-white/[0.03] p-12 flex items-center justify-center transition-all duration-1000 group-hover/item:border-luxury-gold/40 group-hover/item:bg-[#111]">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-contain grayscale opacity-60 group-hover/item:grayscale-0 group-hover/item:opacity-100 transition-all duration-1000 scale-90 group-hover/item:scale-110" 
                      />
                    </div>
                    <div className="mt-8 text-center space-y-2">
                      <p className="text-[10px] tracking-[0.2em] text-white/40 uppercase group-hover/item:text-luxury-gold transition-colors">{item.category}</p>
                      <p className="text-xs text-white font-serif italic tracking-wide">{item.name}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
            {/* Soft Fading Edges */}
            <div className="absolute inset-y-0 left-0 w-60 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-60 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}