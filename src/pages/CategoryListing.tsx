import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FadeIn } from "../components/ui/FadeIn";
import { PageTransition } from "../components/ui/PageTransition";
import { products, categories } from "../data/mockData";
import { cn } from "../lib/utils";

export function CategoryListing() {
  const { categoryId } = useParams();
  const [activeFilter, setActiveFilter] = useState(categoryId || "all");

  const filteredProducts = activeFilter === "all" 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <PageTransition>
      <main className="pt-32 pb-20 px-6 md:px-12 min-h-screen bg-nordic-bg">
        
        {/* Header & Filters */}
        <div className="flex flex-col gap-8 mb-16 md:mb-24">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-light capitalize">
              {categoryId ? categories.find(c => c.id === categoryId)?.name : "All Products"}
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <div className="flex gap-8 border-b border-black/10 pb-4 overflow-x-auto no-scrollbar">
              <Link 
                to="/collection"
                className={cn(
                  "text-xs uppercase tracking-widest whitespace-nowrap transition-colors",
                  activeFilter === "all" ? "text-black font-medium" : "text-nordic-muted hover:text-black"
                )}
                onClick={() => setActiveFilter("all")}
              >
                All
              </Link>
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  to={`/collection/${cat.id}`}
                  className={cn(
                    "text-xs uppercase tracking-widest whitespace-nowrap transition-colors",
                    activeFilter === cat.id ? "text-black font-medium" : "text-nordic-muted hover:text-black"
                  )}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <FadeIn key={product.id} delay={idx * 0.1}>
              <Link to={`/product/${product.id}`} className="group block">
                <div className="aspect-square overflow-hidden bg-[#F0EFED] mb-4 relative">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-multiply transition-all duration-700 ease-out group-hover:-translate-y-1 group-hover:shadow-lg"
                  />
                </div>
                <div className="flex justify-between items-baseline border-b border-transparent group-hover:border-black/10 pb-2 transition-colors">
                  <h3 className="text-sm font-medium text-nordic-text relative">
                    {product.name}
                    <span className="absolute left-0 bottom-0 w-0 h-px bg-black transition-all duration-500 group-hover:w-full" />
                  </h3>
                  <span className="text-xs text-nordic-muted">{product.price}</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center text-nordic-muted font-light">
            No products found in this category yet.
          </div>
        )}

      </main>
    </PageTransition>
  );
}
