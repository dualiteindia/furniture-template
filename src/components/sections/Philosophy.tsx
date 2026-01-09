import { FadeIn } from "../ui/FadeIn";

export function Philosophy() {
  return (
    <section className="py-24 md:py-40 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Image Composite - Removed white background container */}
        <div className="md:col-span-5 md:col-start-2 relative">
          <FadeIn>
            <div className="relative aspect-square">
              {/* Technical Drawing Overlay Hint - Kept for style, but on transparent bg */}
              <div className="absolute top-8 right-8 w-24 h-24 border border-black/10 opacity-50 pointer-events-none" />
              <div className="absolute top-8 right-8 w-24 h-px bg-black/10 opacity-50 pointer-events-none mt-4" />
              
              <img 
                src="https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=800&auto=format&fit=crop" 
                alt="Table Design"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
          </FadeIn>
        </div>

        {/* Right Text Content */}
        <div className="md:col-span-5 md:col-start-8">
          <FadeIn delay={0.2}>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-nordic-text">
              We create our designs with a special focus on ergonomics, quality materials, and timeless aesthetics. 
              Every curve, every joint, and every texture is designed to support the body and spirit. 
              Using natural materials and subtle proportions, we create furniture that looks as intelligent as it is comfortable.
            </p>
            
            <p className="mt-12 text-sm text-nordic-text/60 font-light">
              From raw materials to warm products – all in one studio.
            </p>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
