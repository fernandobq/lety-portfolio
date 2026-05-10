import type { Plate } from "@/types/project";
import { PlateBleed } from "./PlateBleed";
import { PlatePair } from "./PlatePair";
import { PlateBleedTall } from "./PlateBleedTall";
import { PlateCrops } from "./PlateCrops";
import { PlateOffset } from "./PlateOffset";
import { PlateTail } from "./PlateTail";

/**
 * Renders an editorial gallery from rows produced by getGalleryRows().
 * Each row has 1 or 2 plates depending on the layout.
 */
export function Gallery({ rows }: { rows: Plate[][] }) {
  return (
    <section className="gallery">
      {rows.map((row, i) => {
        const first = row[0];
        if (row.length === 2 && first.layout === "pair-wide") {
          const wide = row.find((p) => p.layout === "pair-wide");
          const narrow = row.find((p) => p.layout === "pair-narrow");
          if (!wide || !narrow) return null;
          return <PlatePair key={i} wide={wide} narrow={narrow} />;
        }
        switch (first.layout) {
          case "bleed":      return <PlateBleed      key={i} plate={first} />;
          case "bleed-tall": return <PlateBleedTall  key={i} plate={first} />;
          case "crops":      return <PlateCrops      key={i} plate={first} />;
          case "offset":     return <PlateOffset     key={i} plate={first} />;
          case "tail":       return <PlateTail       key={i} plate={first} />;
          default:           return null;
        }
      })}
    </section>
  );
}
