import { motion } from "framer-motion";
import { FadeIn } from "../ui/FadeIn";
import { categories } from "../../data/mockData";

export function Categories() {
  return (
    <section className="py-20 overflow-hidden bg-nordic-bg">
      <FadeIn className="mb-8 px-6 md:px-10">
        <h2 className="text-sm font-medium uppercase tracking-widest text-nordic-muted">Collections</h2>
      </FadeIn>
      
      <div className="flex overflow-hidden w-full">
        <motion.div 
          className="flex gap-6 md:gap-8 min-w-full pl-6 md:pl-10"
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ 
            repeat: Infinity, 
            duration: 30, 
            ease: "linear" 
          }}
        >
          {/* Duplicate list for seamless loop */}
          {[...categories, ...categories, ...categories].map((cat, idx) => (
            <div key={`${cat.name}-${idx}`} className="relative shrink-0 w-[280px] md:w-[350px] group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden bg-[#F0EFED] mb-3">
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="w-full h-full object-cover mix-blend-multiply opacity-95 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
                />
              </div>
              <div className="border-b border-black/20 pb-2 group-hover:border-black/60 transition-colors">
                <h3 className="text-xs font-medium uppercase tracking-wide text-nordic-text">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
