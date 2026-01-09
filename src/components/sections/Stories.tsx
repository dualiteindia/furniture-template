import { FadeIn } from "../ui/FadeIn";
import { ArrowRight } from "lucide-react";

export function Stories() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#F9F9F9]">
      <FadeIn className="mb-12">
        <h2 className="text-2xl font-light">Stories</h2>
      </FadeIn>

      <div className="space-y-12">
        {[
          { date: "Jul 25, 2025", title: "NORDEN Wins Gold at India Design ID 2025", desc: "We're proud to announce that our Aravali Chair has received Gold in this year's IDID. The jury praised its proportion, honesty, and timeless presence.", img: "https://www.dropbox.com/scl/fi/wcy3jo97l8fyhq1ncv6rl/L8EYn6gku4w0qLsTB0VigO7Jw.avif?rlkey=ffqueqmc9z45mj1bu2d591tkb&st=gtfskzsl&raw=1" },
          { date: "Jun 12, 2025", title: "Introducing the Veda Collection", desc: "Meet Veda – our latest family of seating, designed for everyday calm. Made from solid teak and shaped with quiet curves, each piece transitions effortlessly between home and studio.", img: "https://www.dropbox.com/scl/fi/7qbf5wjigtr3ibfhxr1sf/786dia51PKHdS7pn6p8T8PAdCwI.avif?rlkey=p45qr1oyq28ql511bjfhjwldt&st=j5blnwd3&raw=1" }
        ].map((story, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-nordic-text/5 pb-12 last:border-0">
            <div className="md:col-span-3">
              <div className="aspect-square bg-white p-4 flex items-center justify-center overflow-hidden">
                <img src={story.img} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <div className="md:col-span-3">
               <span className="text-[10px] text-nordic-muted uppercase tracking-widest block mb-2">{story.date}</span>
               <h3 className="text-lg font-medium leading-tight group-hover:text-nordic-text/70 transition-colors">{story.title}</h3>
            </div>
            <div className="md:col-span-1"></div>
            <div className="md:col-span-5 flex flex-col justify-between h-full">
               <div className="mb-4">
                 <p className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2">Recognized for timeless design and material integrity.</p>
                 <p className="text-sm text-nordic-text/70 leading-relaxed">{story.desc}</p>
               </div>
               <div className="flex justify-between items-center mt-4">
                 <span className="text-[10px] uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">Read More</span>
                 <ArrowRight className="w-3 h-3 text-nordic-muted" />
               </div>
            </div>
          </FadeIn>
        ))}
        
        <div className="text-center pt-8">
           <button className="text-xs uppercase tracking-widest border-b border-transparent hover:border-nordic-text pb-1 transition-colors">All Stories</button>
        </div>
      </div>
    </section>
  );
}
