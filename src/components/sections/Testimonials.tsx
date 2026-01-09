import { FadeIn } from "../ui/FadeIn";

export function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12">
      <FadeIn className="mb-12">
        <h2 className="text-2xl font-light">Testimonials</h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            name: "Aditya Verma",
            role: "Project Manager at Vastu Shilpa",
            text: "Effortless collaboration and precise execution. Their team exceeded all expectations.",
            img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=compress&fit=crop",
          },
          {
            name: "Meera Reddy",
            role: "Founder of The Design House",
            text: "Not just furniture – it's functional art. Elegant, smart, and deeply human.",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=compress&fit=crop",
          },
        ].map((item, idx) => (
          <FadeIn
            key={idx}
            delay={idx * 0.2}
            className="bg-white p-8 md:p-12 border border-nordic-text/5"
          >
            <div className="flex items-center gap-4 mb-6">
              <img
                src={item.img}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover grayscale opacity-80"
              />
              <div>
                <h4 className="text-sm font-medium">{item.name}</h4>
                <p className="text-[10px] uppercase tracking-wider text-nordic-muted">
                  {item.role}
                </p>
              </div>
            </div>
            <p className="text-sm text-nordic-text/80 font-light leading-relaxed">
              "{item.text}"
            </p>
            <div className="mt-8 flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest text-nordic-muted opacity-50">
                Prev
              </span>
              <span className="text-[10px] uppercase tracking-widest text-nordic-muted opacity-50">
                Next
              </span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

