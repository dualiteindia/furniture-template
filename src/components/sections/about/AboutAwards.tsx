import { FadeIn } from "../../ui/FadeIn";

export function AboutAwards() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <FadeIn className="mb-12 flex justify-between items-end">
        <h2 className="text-3xl font-light">Awards</h2>
        <p className="text-[10px] uppercase tracking-widest text-nordic-muted text-right hidden md:block">
          We don't design for trophies.
          <br />
          We design to earn respect.
        </p>
      </FadeIn>

      <div className="w-full">
        {[
          {
            year: new Date().getFullYear(),
            name: "Scandinavian Design Awards",
            rank: "Gold",
          },
          {
            year: new Date().getFullYear() - 1,
            name: "Minimal Design Showcase, Copenhagen",
            rank: "Bronze",
          },
          {
            year: new Date().getFullYear() - 2,
            name: "Global Woodwork Excellence Awards",
            rank: "Gold",
          },
          {
            year: new Date().getFullYear() - 3,
            name: "Red Dot Design",
            rank: "Silver",
          },
        ].map((award, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <div className="flex justify-between items-center py-6 border-b border-nordic-text/10 text-sm group hover:bg-nordic-bg/30 transition-colors px-2">
              <span className="text-nordic-muted w-24">{award.year}</span>
              <span className="flex-1 font-medium text-nordic-text/90">
                {award.name}
              </span>
              <span className="text-nordic-muted text-xs uppercase tracking-widest">
                {award.rank}
              </span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

