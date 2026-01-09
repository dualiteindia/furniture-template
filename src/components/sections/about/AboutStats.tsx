import { FadeIn } from "../../ui/FadeIn";

export function AboutStats() {
  return (
    <section className="py-20 px-6 md:px-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20">
        {[
          { num: "587", label: "Items Delivered" },
          { num: "15", label: "Years of Experience" },
          { num: "18", label: "Employees" },
          { num: "20", label: "Partners" },
        ].map((stat, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <div className="border-t border-nordic-text/20 pt-6">
              <span className="text-3xl md:text-4xl font-light block mb-2">{stat.num}</span>
              <span className="text-xs uppercase tracking-widest text-nordic-muted">{stat.label}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
