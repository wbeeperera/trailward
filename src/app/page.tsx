import Hero from "@/components/Hero";
import Tours from "@/components/sections/Tours";
import About from "@/components/sections/About";
import FeaturedTours from "@/components/sections/FeaturedTours";
import Included from "@/components/sections/Included";
import Locations from "@/components/sections/Locations";
import Safety from "@/components/sections/Safety";
import Guide from "@/components/sections/Guide";

export default function Home() {
  return (
    <main>
      <Hero />
      <Tours />
      <About />
      <FeaturedTours />
      <Included />
      <Locations videoBackground />
      <Safety />
      <Guide />
    </main>
  );
}
