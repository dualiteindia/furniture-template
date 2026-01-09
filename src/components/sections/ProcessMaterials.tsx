import { FadeIn } from "../ui/FadeIn";

const processSteps = [
  { id: "01", title: "Sourcing", desc: "We begin with honest materials – responsibly sourced wood, textiles and metal – selected for longevity, tactility and beauty." },
  { id: "02", title: "Design & Proportion", desc: "Each piece is thoughtfully shaped to balance function and form. We refine proportions, ergonomics and structure down to the millimeter." },
  { id: "03", title: "Crafting", desc: "Our workshop brings the design to life using traditional joinery, precision tools and human touch. No shortcuts. Only care." },
  { id: "04", title: "Finishing & Assembly", desc: "Natural oils, soft matte coatings and hand-polished surfaces complete the piece – ready to live in real homes and age gracefully." },
];

const materials = [
  { 
    name: "Birch", 
    desc: "Smooth, fine-grained hardwood with high strength and light color. Takes stains evenly and resists warping.", 
    img: "https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/urMASv4Nj386QICR4n6YRkBQsns.avif" 
  },
  { 
    name: "Pine", 
    desc: "Lightweight and easy to work with, pine has a warm tone and natural charm. Its soft texture allows for smooth cutting.", 
    img: "https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/Hdr7tLeuFQUJjtKvRpBTVIgpck.avif" 
  },
  { 
    name: "Oak", 
    desc: "Very hard and dense with a pronounced grain. Naturally resistant to moisture and wear.", 
    img: "https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/EpeTYbrKQEzYVCwMOw2eUXGA8.avif" 
  },
  { 
    name: "Ash", 
    desc: "Tough and elastic with straight grain and good shock resistance. Bends well and finishes smoothly.", 
    img: "https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/QgGrMUPsC5MGirXq6nSiTKUdYo.avif" 
  },
];

export function ProcessMaterials() {
  return (
    <section className="py-32 px-6 md:px-12 bg-nordic-bg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
        
        {/* Process Column */}
        <div>
          <FadeIn className="mb-20">
            <h2 className="text-4xl font-light">Process</h2>
          </FadeIn>
          <div className="space-y-16">
            {processSteps.map((step, idx) => (
              <FadeIn key={step.id} delay={idx * 0.1} className="relative pl-12">
                <span className="text-xs text-nordic-muted absolute left-0 top-1">{step.id}</span>
                <div>
                  <h3 className="text-xl font-normal mb-4 text-nordic-text">{step.title}</h3>
                  <p className="text-sm text-nordic-text/60 leading-relaxed max-w-md font-light">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Materials Column */}
        <div>
          <FadeIn className="mb-20">
            <h2 className="text-4xl font-light">Our Materials</h2>
          </FadeIn>
          <div className="space-y-0">
            {materials.map((mat, idx) => (
              <FadeIn key={mat.name} delay={idx * 0.1}>
                <div className="flex items-center gap-8 py-8 border-b border-black/10 last:border-0 group">
                  {/* Texture Image */}
                  <div className="w-20 h-24 shrink-0 overflow-hidden opacity-90 group-hover:opacity-100 transition-opacity">
                    <img 
                      src={mat.img} 
                      alt={mat.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  
                  <div className="flex-1 text-right">
                    <h3 className="text-lg font-normal mb-2 text-nordic-text">{mat.name}</h3>
                    <p className="text-xs text-nordic-text/60 leading-relaxed ml-auto max-w-xs font-light">
                      {mat.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
