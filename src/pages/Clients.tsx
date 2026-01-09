import { FadeIn } from "../components/ui/FadeIn";
import { PageTransition } from "../components/ui/PageTransition";

const clients = [
  {
    name: "Vana Studio",
    desc: "A contemporary furniture boutique in Juhu, Mumbai.",
    project: "NORDEN developed a custom seating series with smoked oak and wool for their gallery space, blending display and rest in one system.",
    logoFont: "font-serif" 
  },
  {
    name: "Roshni & Rekha",
    desc: "A minimalist concept store focused on light and linear forms in Delhi.",
    project: "We designed modular shelving and display units tailored to their narrow layout, using solid ash and brushed metal accents.",
    logoFont: "font-sans font-bold"
  },
  {
    name: "Sattva Living",
    desc: "A curated retail space near Indiranagar featuring modern design classics.",
    project: "NORDEN provided bespoke counters, benches, and stools to echo the soft geometry of the store's architecture.",
    logoFont: "font-sans font-black tracking-tighter"
  },
  {
    name: "Studio Pahad",
    desc: "A hybrid design showroom and café in Manali.",
    project: "We crafted a series of custom café tables and communal benches, all finished in hand-oiled birch, designed for long conversation and calm presence.",
    logoFont: "font-serif italic"
  },
  {
    name: "Tatva",
    desc: "An upscale home interior showroom in central Bengaluru.",
    project: "NORDEN created a center-stage lounge installation – including armchairs and a sculptural daybed – to anchor the seasonal product displays.",
    logoFont: "font-sans tracking-[0.3em] text-xs"
  }
];

export function Clients() {
  return (
    <PageTransition>
      <main className="pt-32 pb-20 px-6 md:px-12 min-h-screen bg-nordic-bg">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-6">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-light text-nordic-text">Clients</h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-xs text-nordic-muted mt-4 md:mt-0">
              Clients from all over the world.
            </p>
          </FadeIn>
        </div>

        {/* Client List */}
        <div className="flex flex-col">
          {clients.map((client, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="group border-b border-black/10 py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
                
                {/* Logo Column (Left) */}
                <div className="md:col-span-3">
                  <div className="bg-white aspect-square w-full md:w-48 flex items-center justify-center p-8 shadow-sm">
                    <span className={`text-xl md:text-2xl text-center text-black ${client.logoFont}`}>
                      {client.name.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Info Column (Center) */}
                <div className="md:col-span-4 pt-4">
                  <h2 className="text-2xl md:text-3xl font-light text-nordic-text mb-4">
                    {client.name}
                  </h2>
                  <p className="text-xs font-medium text-nordic-text/80 leading-relaxed max-w-xs">
                    {client.desc}
                  </p>
                </div>

                {/* Project Column (Right) */}
                <div className="md:col-span-5 pt-4">
                  <p className="text-sm text-nordic-text/60 leading-relaxed font-light max-w-md">
                    {client.project}
                  </p>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </main>
    </PageTransition>
  );
}
