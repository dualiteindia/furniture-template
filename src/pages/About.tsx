import { AboutHero } from "../components/sections/about/AboutHero";
import { AboutPhilosophy } from "../components/sections/about/AboutPhilosophy";
import { AboutStats } from "../components/sections/about/AboutStats";
import { AboutFounder } from "../components/sections/about/AboutFounder";
import { AboutTeam } from "../components/sections/about/AboutTeam";
import { AboutProcess } from "../components/sections/about/AboutProcess";
import { AboutAwards } from "../components/sections/about/AboutAwards";

export function About() {
  return (
    <main className="bg-nordic-bg">
      <AboutHero />
      <AboutPhilosophy />
      <AboutStats />
      <AboutFounder />
      <AboutTeam />
      <AboutProcess />
      <AboutAwards />
    </main>
  );
}
