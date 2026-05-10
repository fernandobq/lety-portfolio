import type { PlateTitle as PlateTitleType } from "@/types/project";

/**
 * Renders a structured PlateTitle as text with the emphasis word in <em>.
 */
export function PlateTitle({ title }: { title: PlateTitleType }) {
  return (
    <>
      {title.before ?? ""}
      <em>{title.emphasis}</em>
      {title.after ?? ""}
    </>
  );
}

export function plateTitleString(title: PlateTitleType): string {
  return `${title.before ?? ""}${title.emphasis}${title.after ?? ""}`;
}
