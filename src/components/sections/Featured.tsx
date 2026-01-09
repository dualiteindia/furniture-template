import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Eye } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

const products = [
  {
    id: 1,
    name: "Soft Cotton Sofa",
    price: "EUR 4500",
    sku: "SKU [2316544899]",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1600&auto=compress&fit=crop",
    desc: "Designed for modern living, the Soft Cotton Sofa combines deep comfort with a light, airy silhouette.",
  },
  {
    id: 2,
    name: "Oslo Lounge Chair",
    price: "EUR 1250",
    sku: "SKU [8849201123]",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1600&auto=compress&fit=crop",
    desc: "A low-profile lounge chair featuring solid oak frame and natural linen upholstery.",
  },
  {
    id: 3,
    name: "Nordic Daybed",
    price: "EUR 2800",
    sku: "SKU [9938120044]",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1600&auto=compress&fit=crop",
    desc: "Minimalist daybed for versatile living spaces. Hand-finished ash wood.",
  },
];

export function Featured() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Cursor Motion Values
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Smooth spring animation for cursor
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const nextProduct = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const currentProduct = products[currentIndex];

  return (
    <section className="w-full bg-nordic-bg overflow-hidden">
      <div className="flex flex-col md:flex-row h-auto md:h-[85vh] w-full">
        {/* Left Column: Image Carousel */}
        <div
          className="relative w-full md:w-[60%] h-[60vh] md:h-full bg-[#EBE9E4] overflow-hidden cursor-none group"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onMouseMove={handleMouseMove}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={currentIndex}
              src={currentProduct.image}
              custom={direction}
              variants={{
                enter: (direction: number) => ({
                  x: direction > 0 ? "100%" : "-100%",
                  opacity: 0,
                }),
                center: { x: 0, opacity: 1 },
                exit: (direction: number) => ({
                  x: direction > 0 ? "-100%" : "100%",
                  opacity: 0,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0 w-full h-full object-cover"
              alt={currentProduct.name}
            />
          </AnimatePresence>

          {/* Custom Cursor */}
          <motion.div
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              scale: isHovering ? 1 : 0,
              opacity: isHovering ? 1 : 0,
            }}
            className="absolute pointer-events-none z-20 w-24 h-24 bg-white/90 backdrop-blur-sm rounded-full flex flex-col items-center justify-center text-black shadow-lg"
          >
            <Eye className="w-6 h-6 mb-1" strokeWidth={1.5} />
            <span className="text-[10px] uppercase tracking-widest font-medium">
              View
            </span>
          </motion.div>

          {/* Navigation Controls (Overlay on Image) */}
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex justify-between items-end z-10 pointer-events-none">
            <button
              onClick={prevProduct}
              name="prev-product"
              className="pointer-events-auto text-xs font-medium uppercase tracking-widest text-white/80 hover:text-white transition-colors mix-blend-difference"
            >
              Prev
            </button>
            <button
              onClick={nextProduct}
              name="next-product"
              className="pointer-events-auto text-xs font-medium uppercase tracking-widest text-white/80 hover:text-white transition-colors mix-blend-difference"
            >
              Next
            </button>
          </div>
        </div>

        {/* Right Column: Product Details */}
        <div className="w-full md:w-[40%] flex flex-col justify-center px-8 md:px-20 py-12 md:py-0 bg-nordic-bg relative">
          <FadeIn key={currentIndex} className="w-full">
            <h2 className="text-3xl md:text-4xl font-light mb-8 text-nordic-text">
              {currentProduct.name}
            </h2>

            <div className="w-full h-px bg-black/10 mb-4" />

            <div className="flex justify-between items-center text-xs uppercase tracking-widest text-nordic-muted">
              <span className="text-nordic-text">{currentProduct.price}</span>
              <span>{currentProduct.sku}</span>
            </div>

            <p className="mt-12 text-sm text-nordic-text/70 leading-relaxed max-w-sm">
              {currentProduct.desc}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

