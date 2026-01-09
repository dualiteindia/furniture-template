import { Link } from "react-router-dom";
import { FadeIn } from "../components/ui/FadeIn";
import { PageTransition } from "../components/ui/PageTransition";
import { categories } from "../data/mockData";

export function Collection() {
  return (
    <PageTransition>
      <main className="pt-32 pb-20 px-6 md:px-12 min-h-screen bg-nordic-bg">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 border-b border-black/10 pb-6">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-light text-nordic-text">Collection</h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-xs uppercase tracking-widest text-nordic-muted mt-4 md:mt-0">
              Intelligent Comfort. Naturally.
            </p>
          </FadeIn>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {categories.map((cat, idx) => (
            <FadeIn key={cat.id} delay={idx * 0.1}>
              <Link to={`/collection/${cat.id}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#F0EFED] mb-4 relative">
                  <img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-b border-black/20 pb-3 group-hover:border-black/60 transition-colors">
                  <h2 className="text-sm font-medium text-nordic-text">{cat.name}</h2>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

      </main>
    </PageTransition>
  );
}
