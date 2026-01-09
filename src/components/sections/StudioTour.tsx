import { FadeIn } from "../ui/FadeIn";
import { Play } from "lucide-react";

export function StudioTour() {
  return (
    <section className="py-24 px-6 md:px-12">
      <FadeIn className="mb-12">
        <h2 className="text-2xl font-light">Studio Tour</h2>
      </FadeIn>

      <div className="relative h-[400px] md:h-[500px] w-full max-w-5xl mx-auto">
        {/* Scattered Images Grid Layout */}
        <FadeIn
          delay={0.1}
          className="absolute top-10 left-0 w-48 aspect-square overflow-hidden hidden md:block"
        >
          <img
            src="https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/10002-1.avif"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </FadeIn>

        <FadeIn
          delay={0.2}
          className="absolute top-0 left-[25%] w-64 aspect-[4/3] overflow-hidden"
        >
          <img
            src="https://69sfgmk1pv2omedb.public.blob.vercel-storage.com/new-templates/furniture/10001-1.avif"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </FadeIn>

        <FadeIn
          delay={0.3}
          className="absolute bottom-10 right-[20%] w-56 aspect-square overflow-hidden hidden md:block"
        >
          <img
            src="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=400&auto=compress&fit=crop"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </FadeIn>

        <FadeIn
          delay={0.4}
          className="absolute top-20 right-0 w-40 aspect-[3/4] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=400&auto=compress&fit=crop"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </FadeIn>

        {/* Center Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <FadeIn delay={0.5} className="pointer-events-auto">
            <button
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group"
              name="play-video"
            >
              <Play
                className="w-6 h-6 ml-1 text-nordic-text group-hover:text-black"
                fill="currentColor"
              />
            </button>
            <p className="text-[10px] uppercase tracking-widest text-center mt-4 font-medium">
              Play Video
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

