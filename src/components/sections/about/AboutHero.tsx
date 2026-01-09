import { motion } from "framer-motion";
import { FadeIn } from "../../ui/FadeIn";

const row1Images = [
  "https://www.dropbox.com/scl/fi/g8fmu6e0oqzwnkf9548c3/1jVWgPUzV3BGbiyilOfJmjoU6MY.avif?rlkey=us4p938m02ssufam7ovhsv8mh&st=c0435vwq&raw=1", // Updated Studio Atmosphere
  "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=600&auto=format&fit=crop", // Sketch
  "https://images.unsplash.com/photo-1503602642458-23211144584b?q=80&w=600&auto=format&fit=crop", // Workshop
  "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=600&auto=format&fit=crop", // Chair Detail
  "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=600&auto=format&fit=crop", // Tools
];

const row2Images = [
  "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=600&auto=format&fit=crop", // Wood Detail
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop", // Texture
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop", // Finished Chair
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop", // Sofa
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop", // Minimal Room
];

export function AboutHero() {
  return (
    <section className="pt-32 pb-20 w-full overflow-hidden">
      
      {/* Header Section */}
      <div className="px-6 md:px-12 mb-12 flex flex-col md:flex-row justify-between items-end">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-light">About</h1>
        </FadeIn>
        
        <FadeIn delay={0.2} className="hidden md:flex gap-12 text-[10px] uppercase tracking-widest text-nordic-muted">
          <span>Bengaluru, India</span>
          <span>Weather: 28°C Sunny</span>
          <span>12°58'N 77°38'E</span>
        </FadeIn>
      </div>

      {/* Carousel Container */}
      <div className="flex flex-col gap-4">
        
        {/* Top Row: Left to Right */}
        <div className="flex overflow-hidden w-full">
          <motion.div 
            className="flex gap-4 min-w-full"
            initial={{ x: "-50%" }}
            animate={{ x: "0%" }}
            transition={{ 
              repeat: Infinity, 
              duration: 40, 
              ease: "linear" 
            }}
          >
            {[...row1Images, ...row1Images, ...row1Images].map((src, idx) => (
              <div key={`row1-${idx}`} className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] shrink-0 bg-gray-200">
                <img 
                  src={src} 
                  alt="Studio Atmosphere" 
                  className="w-full h-full object-cover grayscale contrast-[0.95] brightness-[1.05]"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Row: Right to Left */}
        <div className="flex overflow-hidden w-full">
          <motion.div 
            className="flex gap-4 min-w-full"
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{ 
              repeat: Infinity, 
              duration: 40, 
              ease: "linear" 
            }}
          >
             {[...row2Images, ...row2Images, ...row2Images].map((src, idx) => (
              <div key={`row2-${idx}`} className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] shrink-0 bg-gray-200">
                <img 
                  src={src} 
                  alt="Studio Process" 
                  className="w-full h-full object-cover grayscale contrast-[0.95] brightness-[1.05]"
                />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
