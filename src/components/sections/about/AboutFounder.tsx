import { FadeIn } from "../../ui/FadeIn";

export function AboutFounder() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#F9F8F6]">
      <div className="max-w-2xl mx-auto text-center bg-white p-12 md:p-20 shadow-sm">
        <FadeIn>
          <div className="w-32 h-20 mx-auto mb-8 overflow-hidden grayscale">
            <img
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=compress&fit=crop"
              alt="Founder"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-sm md:text-base text-nordic-text/80 font-light leading-relaxed mb-8">
            We didn't just want to make furniture. We wanted to build tools for
            living – pieces that support stillness, clarity and warmth. Every
            decision we make from design to material to finish – is about
            helping people feel more at home in their space.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="font-serif italic text-2xl text-nordic-text/60">
            Arjun Nair
          </div>
          <p className="text-[10px] uppercase tracking-widest text-nordic-muted mt-2">
            Founder & CEO at NORDEN Studio
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

