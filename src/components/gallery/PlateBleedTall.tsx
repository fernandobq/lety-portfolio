import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateBleedTall({ plate }: { plate: Plate }) {
  return (
    <Reveal as="article" className="work work-bleed work-bleed-tall">
      <Link
        href={`/projects/${plate.slug}`}
        className="work"
        aria-label={`Open ${plateTitleString(plate.title)}`}
      >
        <Parallax intensity={plate.parallax} className="work-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate.thumbnail} alt="" />
        </Parallax>
        <div className="work-cap work-cap-overlay">
          <span className="cap-num">Plate {plate.number}</span>
          <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
          <p className="work-meta">{plate.meta}</p>
        </div>
      </Link>
    </Reveal>
  );
}
