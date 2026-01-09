import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "../ui/FadeIn";

export function Showcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Map scroll progress to a subtle scale increase (1.0 -> 1.15)
  // This creates a "breathing" zoom effect as you scroll past
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section className="py-20 px-6 md:px-12 bg-[#F2F0EB]">
      <div className="flex flex-col items-center">
        <FadeIn className="w-full max-w-4xl relative">
          <div
            ref={ref}
            className="aspect-[16/9] md:aspect-[2/1] overflow-hidden bg-gray-200"
          >
            <motion.img
              style={{ scale }}
              src="https://images.unsplash.com/photo-1532372320572-cda25653a26d?q=80&w=1600&auto=compress&fit=crop"
              alt="New Sidetables Collection"
              className="w-full h-full object-cover object-center will-change-transform"
            />
          </div>
          <div className="mt-6 flex justify-between items-end border-b border-nordic-text/10 pb-2">
            <h3 className="text-sm font-medium">New Sidetables Collection</h3>
            <span className="text-xs text-nordic-muted">
              {new Date().getFullYear()}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

