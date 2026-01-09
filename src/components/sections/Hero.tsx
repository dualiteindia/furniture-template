import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative pt-32 md:pt-40 pb-12 px-6 md:px-10 min-h-screen flex flex-col overflow-hidden">
      
      {/* Main Content Wrapper */}
      <div className="relative z-0 w-full">
        
        {/* Massive Headline - Set z-0 to ensure it stays behind */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-0 text-[23vw] leading-[0.75] font-medium tracking-tighter text-black select-none -ml-2 md:-ml-4"
        >
          NORDEN
        </motion.h1>

        {/* Floating Chair Image - Updated Source & Stacking */}
        {/* Added z-20 to ensure it sits on top of the text (z-0) */}
        <div className="absolute top-[2vw] right-[-5%] md:right-[5%] w-[70%] md:w-[45%] z-20 pointer-events-none">
          <motion.div style={{ y }}>
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1.0], delay: 0.4 }}
              src="https://www.dropbox.com/scl/fi/e56ovap08nqs4hp2jbo4v/h4OvM37bGzomhV049Kn7WT775Gs.avif?rlkey=9smg3gq8nlqf7oq13ebiu79xb&st=0kef0im5&raw=1" 
              alt="Signature Chair"
              className="w-full h-auto object-contain"
            />
          </motion.div>
        </div>

        {/* Subheadline */}
        <div className="mt-24 md:mt-32 max-w-2xl relative z-10">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-3xl md:text-5xl font-light tracking-tight text-nordic-text"
          >
            Intelligent Comfort. Naturally.
          </motion.h2>
        </div>
      </div>

      {/* Footer / Divider Section */}
      <div className="mt-auto pt-24 md:pt-32 relative z-10">
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
          className="w-full h-px bg-black/80 origin-left mb-4"
        />
        
        <div className="flex justify-between items-start text-xs md:text-sm font-medium tracking-wide text-nordic-text/80">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex gap-8"
          >
            <span>+91 80 1234 5678</span>
            <span>Bengaluru, India</span>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
