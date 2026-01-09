import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FadeIn } from "../components/ui/FadeIn";
import { PageTransition } from "../components/ui/PageTransition";
import { AccordionItem } from "../components/ui/Accordion";
import { Lightbox } from "../components/ui/Lightbox";
import { products } from "../data/mockData";
import { ArrowLeft, ArrowUp } from "lucide-react";

export function ProductPage() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === productId);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product)
    return <div className="pt-40 text-center">Product not found</div>;

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <PageTransition>
      <main className="pt-24 md:pt-32 min-h-screen bg-nordic-bg">
        {/* Breadcrumbs */}
        <div className="px-6 md:px-12 mb-8 flex items-center gap-2 text-[10px] uppercase tracking-widest text-nordic-muted">
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-black">
            Collection
          </Link>
          <span>/</span>
          <Link
            to={`/collection/${product.category}`}
            className="hover:text-black"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </div>

        <div className="flex flex-col md:flex-row border-t border-black/5">
          {/* Left: Image Grid (Scrollable) */}
          <div className="w-full md:w-[65%] border-r border-black/5">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`relative cursor-zoom-in overflow-hidden group border-b border-black/5 ${
                    idx % 2 === 0 ? "border-r" : ""
                  }`}
                  onClick={() => openLightbox(idx)}
                >
                  <div className="aspect-square bg-[#F5F5F3]">
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Sticky Details Panel */}
          <div className="w-full md:w-[35%] relative">
            <div className="sticky top-24 p-8 md:p-12 h-fit">
              <FadeIn>
                <h1 className="text-3xl md:text-4xl font-light mb-2 text-nordic-text leading-tight">
                  {product.name}
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-nordic-muted mb-8">
                  SKU [{product.sku}]
                </p>

                <p className="text-sm text-nordic-text/80 leading-relaxed font-light mb-12">
                  {product.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-12 text-xs">
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Dimensions:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.dimensions}
                    </span>
                  </div>
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Material:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.material}
                    </span>
                  </div>
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Seat height:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.seatHeight}
                    </span>
                  </div>
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Finish:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.finish}
                    </span>
                  </div>
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Weight:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.weight}
                    </span>
                  </div>
                  <div>
                    <span className="block text-nordic-muted mb-1">
                      Made in:
                    </span>
                    <span className="block text-nordic-text">
                      {product.specs.origin}
                    </span>
                  </div>
                </div>

                {/* Accordions */}
                <div className="mb-12 border-t border-black/10">
                  <AccordionItem title="Is the chair suitable for everyday dining use?">
                    Yes, absolutely. The finish is designed to withstand daily
                    wear, and the ergonomics support long dinners comfortably.
                  </AccordionItem>
                  <AccordionItem title="Can I choose a different wood or finish?">
                    We offer bespoke finishes upon request. Please contact our
                    studio for custom orders.
                  </AccordionItem>
                  <AccordionItem title="Is the chair stockable?">
                    Yes, up to 4 chairs can be stacked safely.
                  </AccordionItem>
                  <AccordionItem title="Do you ship internationally?">
                    We ship worldwide. Shipping costs are calculated at checkout
                    based on your location.
                  </AccordionItem>
                </div>

                {/* Price & Action */}
                <div className="mb-8">
                  <span className="text-lg font-medium block mb-6">
                    {product.price}
                  </span>
                  <button
                    className="w-full py-4 border border-black/20 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors flex justify-between px-6 items-center group"
                    name="for-order-contact-us"
                  >
                    <span>For Order Contact Us</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>

        {/* Floating Controls (Optional, from reference) */}
        <div className="fixed bottom-8 right-8 flex flex-col gap-2 z-40">
          <button
            onClick={() => window.history.back()}
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-nordic-text" />
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ArrowUp className="w-4 h-4 text-nordic-text" />
          </button>
        </div>

        {/* Lightbox Overlay */}
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={product.images}
          currentIndex={currentImageIndex}
          onNext={() =>
            setCurrentImageIndex((prev) => (prev + 1) % product.images.length)
          }
          onPrev={() =>
            setCurrentImageIndex(
              (prev) =>
                (prev - 1 + product.images.length) % product.images.length
            )
          }
        />
      </main>
    </PageTransition>
  );
}

