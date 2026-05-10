import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { PlateTitle, plateTitleString } from "@/components/sections/PlateTitle";
import type { Plate } from "@/types/project";

export function PlateCrops({ plate }: { plate: Plate }) {
  if (!plate.crops || plate.crops.length !== 3) return null;

  return (
    <div className="work-row crops">
      <Reveal as="div" className="crops-cap">
        <span className="cap-num">Plate {plate.number} · details</span>
        <h3 className="work-title"><PlateTitle title={plate.title} /></h3>
        <p className="work-meta">{plate.meta}</p>
        <p className="crops-note">
          Three crops from the same plate, sequenced as the camera pushes in. The whole plate was painted at 18,000 px wide so the inner light could keep its temperature at full zoom.
        </p>
        <Link
          href={`/projects/${plate.slug}`}
          className="crops-link"
          aria-label={`Open ${plateTitleString(plate.title)}`}
        >
          Open the full plate ↗
        </Link>
      </Reveal>

      <div className="crops-strip">
        {plate.crops.map((crop, i) => {
          const style: CSSProperties & Record<string, string | number> = {
            "--ox": crop.ox,
            "--oy": crop.oy,
            "--scale": crop.scale,
          };
          return (
            <Reveal as="figure" key={i} className={`crop crop-${i + 1}`}>
              <Parallax intensity={crop.parallax} mode="crop">
                <div className="crop-mask" style={style}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={plate.thumbnail} alt="" />
                </div>
              </Parallax>
              <figcaption>{crop.caption}</figcaption>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
