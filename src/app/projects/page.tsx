import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { PaperNoise } from "@/components/layout/PaperNoise";
import { SectionHead } from "@/components/sections/SectionHead";
import { Gallery } from "@/components/gallery/Gallery";
import { Colophon } from "@/components/layout/Colophon";
import { getGalleryRows, getPlates } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All plates",
  description: "Selected paintings — atmospheric environments and concept art.",
};

export default function ProjectsPage() {
  const rows = getGalleryRows();
  const total = getPlates().length;

  return (
    <>
      <PaperNoise />
      <TopBar />
      <main id="top">
        <SectionHead
          tag="§"
          before="All "
          emphasis="plates"
          meta={
            <>
              <span>{total} plates · 2021—2026</span>
              <span className="head-rule" />
              <span>Click any plate to read the studio notes.</span>
            </>
          }
        />
        <Gallery rows={rows} />
        <div className="contact">
          <Colophon />
        </div>
      </main>
    </>
  );
}
