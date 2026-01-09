import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface LightboxProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export function Lightbox({
  images,
  isOpen,
  onClose,
  currentIndex,
  onNext,
  onPrev,
}: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-nordic-bg backdrop-blur-md flex items-center justify-center cursor-zoom-out"
        >
          {/* Close Button */}
          <button
            name="close-lightbox"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-8 right-8 p-2 hover:bg-black/5 rounded-full transition-colors z-50"
          >
            <X className="w-6 h-6 text-nordic-text" />
          </button>

          {/* Navigation - Prev */}
          <button
            name="prev-image"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-4 md:left-8 p-4 hover:bg-black/5 rounded-full transition-colors z-50 cursor-pointer"
          >
            <ChevronLeft className="w-8 h-8 text-nordic-text" />
          </button>

          {/* Navigation - Next */}
          <button
            name="next-image"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-4 md:right-8 p-4 hover:bg-black/5 rounded-full transition-colors z-50 cursor-pointer"
          >
            <ChevronRight className="w-8 h-8 text-nordic-text" />
          </button>

          {/* Image */}
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            src={images[currentIndex]}
            alt="Product Detail"
            className="max-h-[90vh] max-w-[90vw] object-contain shadow-xl select-none mix-blend-multiply"
            onClick={() => {
              // Clicking the image itself should also close the lightbox as per requirements
            }}
          />

          {/* Counter */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-nordic-text/60 pointer-events-none">
            {currentIndex + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

