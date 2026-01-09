import { motion } from "framer-motion";

export function Marquee() {
  return (
    <div className="py-12 border-y border-nordic-text/5 overflow-hidden bg-white">
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            <span className="text-2xl md:text-3xl font-light text-nordic-text/80">Crafted for calm</span>
            <span className="text-xl text-nordic-muted">+</span>
            <span className="text-2xl md:text-3xl font-light text-nordic-text/80">Natural materials only</span>
            <span className="text-xl text-nordic-muted">+</span>
            <span className="text-2xl md:text-3xl font-light text-nordic-text/80">Indian Soul</span>
            <span className="text-xl text-nordic-muted">+</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
