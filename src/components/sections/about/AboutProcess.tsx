import { FadeIn } from "../../ui/FadeIn";
import { motion } from "framer-motion";

export function AboutProcess() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#F9F8F6]">
      <div className="flex justify-between items-end mb-16">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-light">Custom Furniture Process</h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <span className="text-[10px] uppercase tracking-widest text-nordic-muted hidden md:block">Made just for you.</span>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
        {[
          { id: "01", title: "Inquiry", desc: "Share your vision, space requirements, and material preferences." },
          { id: "02", title: "Design & Materials", desc: "We propose sketches and material samples for your approval." },
          { id: "03", title: "Crafting", desc: "Our artisans begin building your piece with precision and care. Usually takes 3-6 weeks." },
          { id: "04", title: "Delivery & Installation", desc: "We deliver and install your furniture – ready to become part of your home." },
        ].map((step, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="relative">
            <span className="text-xs text-nordic-muted absolute -left-8 top-1">{step.id}</span>
            <h3 className="text-xl font-medium mb-4">{step.title}</h3>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className="h-px bg-nordic-text/10 mb-4"
            />
            <p className="text-sm text-nordic-muted leading-relaxed max-w-sm">
              {step.desc}
            </p>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.6} className="mt-20">
        <div className="border border-nordic-text/20 p-6 flex justify-between items-center hover:bg-white transition-colors cursor-pointer group">
          <span className="text-xs uppercase tracking-widest">Request a Custom Order</span>
          <span className="text-lg group-hover:translate-x-2 transition-transform duration-300">→</span>
        </div>
      </FadeIn>
    </section>
  );
}
