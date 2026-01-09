import { Hero } from "../components/sections/Hero";
import { Philosophy } from "../components/sections/Philosophy";
import { Categories } from "../components/sections/Categories";
import { Featured } from "../components/sections/Featured";
import { ProcessMaterials } from "../components/sections/ProcessMaterials";
import { Testimonials } from "../components/sections/Testimonials";
import { Showcase } from "../components/sections/Showcase";
import { StudioTour } from "../components/sections/StudioTour";
import { Marquee } from "../components/sections/Marquee";
import { BigImage } from "../components/sections/BigImage";
import { InfoGrid } from "../components/sections/InfoGrid";
import { Stories } from "../components/sections/Stories";

export function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Categories />
      {/* Kept other sections below as they were part of the previous full-page request, 
          but the top 3 sections now strictly match the reference image. */}
      <Featured />
      <ProcessMaterials />
      <Testimonials />
      <Showcase />
      <StudioTour />
      <Marquee />
      <BigImage />
      <InfoGrid />
      <Stories />
    </main>
  );
}
