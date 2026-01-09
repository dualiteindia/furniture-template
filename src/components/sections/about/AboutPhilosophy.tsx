import { FadeIn } from "../../ui/FadeIn";

export function AboutPhilosophy() {
  return (
    <section className="py-32 px-6 md:px-12 flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl w-full">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-nordic-text">
            We believe in design.
          </h2>
        </FadeIn>
        <FadeIn delay={0.4}>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-nordic-text mt-4 md:pl-32">
            In silence.
          </h2>
        </FadeIn>
        <FadeIn delay={0.8}>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-nordic-text mt-4 md:pl-64">
            In touchable surfaces.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24 text-left">
           <FadeIn delay={1.0}>
              <div className="flex gap-4">
                 <span className="text-2xl">♔</span>
                 <p className="text-sm text-nordic-muted leading-relaxed">
                   Founded by a team of designers and craftsmen with over 15 years of experience, our studio combines Scandinavian heritage with modern production techniques. Every piece begins with raw materials – solid wood, natural textiles, honest metal – selected for durability and quiet beauty.
                 </p>
              </div>
           </FadeIn>
           <FadeIn delay={1.2}>
              <div className="flex gap-4">
                 <span className="text-2xl">✎</span>
                 <p className="text-sm text-nordic-muted leading-relaxed">
                   Joint and curve before the first cut is made. Our process blends handcraft with technology – from CNC shaping to traditional joinery, guided by experienced hands. The result is furniture that lives lightly in space, but lasts for decades. From private homes to commercial interiors, we design for thoughtful environments.
                 </p>
              </div>
           </FadeIn>
        </div>
      </div>
    </section>
  );
}
