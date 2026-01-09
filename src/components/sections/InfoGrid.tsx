import { FadeIn } from "../ui/FadeIn";
import { ArrowUpRight } from "lucide-react";

export function InfoGrid() {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        {/* Collaboration */}
        <div>
          <FadeIn>
            <h2 className="text-2xl font-light mb-8">Collaboration</h2>
            <div className="flex gap-8 items-start">
              <div className="w-24 h-24 border border-nordic-text/10 flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-6 h-6 text-nordic-muted" />
              </div>
              <div>
                <p className="text-sm text-nordic-text/80 leading-relaxed mb-8 max-w-sm">
                  Whether you're furnishing a private home, a boutique hotel, or
                  a curated retail space – we offer tailored solutions, material
                  samples, and design support at every stage. Let's create
                  furniture that fits your vision, naturally.
                </p>
                <button
                  className="text-xs uppercase tracking-widest border border-nordic-text/20 px-8 py-3 hover:bg-nordic-text hover:text-white transition-colors"
                  name="contact-us"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Awards */}
        <div>
          <FadeIn delay={0.2}>
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-light">Awards</h2>
              <span className="text-[10px] uppercase tracking-widest text-nordic-muted text-right">
                We don't design for trophies.
                <br />
                We design to earn respect.
              </span>
            </div>

            <div className="space-y-0">
              {[
                {
                  year: new Date().getFullYear(),
                  name: "India Design ID Awards",
                  rank: "Gold",
                },
                {
                  year: new Date().getFullYear(),
                  name: "Asian Furniture Prize",
                  rank: "Gold",
                },
                {
                  year: new Date().getFullYear() - 1,
                  name: "International Craft & Form Fair",
                  rank: "Silver",
                },
                {
                  year: new Date().getFullYear() - 2,
                  name: "Minimal Design Showcase, Mumbai",
                  rank: "Bronze",
                },
                {
                  year: new Date().getFullYear() - 3,
                  name: "Global Woodwork Excellence Awards",
                  rank: "Gold",
                },
              ].map((award, i) => (
                <div
                  key={i}
                  className="flex justify-between py-4 border-b border-nordic-text/10 text-sm"
                >
                  <span className="text-nordic-muted w-16">{award.year}</span>
                  <span className="flex-1 font-medium text-nordic-text/80">
                    {award.name}
                  </span>
                  <span className="text-nordic-muted text-xs uppercase tracking-widest">
                    {award.rank}
                  </span>
                </div>
              ))}
              <div className="pt-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-nordic-muted cursor-pointer hover:text-nordic-text">
                <span>
                  {new Date().getFullYear() - 5} - {new Date().getFullYear()}
                </span>
                <span className="flex items-center gap-1">
                  View All Awards <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

