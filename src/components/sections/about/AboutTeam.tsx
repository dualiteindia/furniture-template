import { FadeIn } from "../../ui/FadeIn";

const team = [
  {
    name: "Rohan Mehta",
    role: "Creative Director",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=compress&fit=crop",
  },
  {
    name: "Ananya Singh",
    role: "Lead Product Designer",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=compress&fit=crop",
  },
  {
    name: "Vikram Das",
    role: "Materials & Sustainability",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=compress&fit=crop",
  },
  {
    name: "Kavita Iyer",
    role: "Design Operations",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=compress&fit=crop",
  },
];

export function AboutTeam() {
  return (
    <section className="py-24 px-6 md:px-12">
      <FadeIn className="mb-16">
        <h2 className="text-3xl font-light">Team</h2>
      </FadeIn>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {team.map((member, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <div className="group cursor-default">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
              </div>
              <h3 className="text-sm font-medium text-nordic-text">
                {member.name}
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-nordic-muted mt-1">
                {member.role}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

