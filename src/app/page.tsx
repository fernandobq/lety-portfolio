import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { Hero } from "@/components/sections/Hero";
import { SectionHead } from "@/components/sections/SectionHead";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/gallery/Gallery";
import { getGalleryRows, getPlateBySlug } from "@/lib/projects";

export default function Home() {
  const heroPlate = getPlateBySlug("cinder-and-bloom");
  if (!heroPlate) throw new Error("Hero plate (cinder-and-bloom) not found in projects.json");
  const rows = getGalleryRows();

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <Hero heroPlate={heroPlate} />

        <SectionHead
          id="works"
          tag="§ II"
          before="Selected "
          emphasis="Works"
          meta={
            <>
              <span>Seven plates · 2021—2026</span>
              <span className="head-rule" />
              <span>Click any plate to read the studio notes.</span>
            </>
          }
        />

        <Gallery rows={rows} />

        <SectionHead
          id="about"
          tag="§ III"
          before="About the "
          emphasis="painter"
          meta={<span>A short note, a portrait.</span>}
        />

        <About />

        <Contact />
      </main>
    </>
  );
}
