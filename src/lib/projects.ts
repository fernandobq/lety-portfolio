import projectsData from "@/data/projects.json";
import type { Plate } from "@/types/project";

const plates = projectsData as Plate[];

/**
 * Editorial gallery order: by `id` ASC (filename id), which is the curated
 * sequence chosen by the design — NOT by date and NOT by display number.
 */
export function getPlates(): Plate[] {
  return [...plates].sort((a, b) => a.id.localeCompare(b.id));
}

export function getPlateBySlug(slug: string): Plate | undefined {
  return plates.find((p) => p.slug === slug);
}

export function getPlateSlugs(): string[] {
  return plates.map((p) => p.slug);
}

/**
 * Groups plates by `rowGroup` to compose the home gallery's editorial rhythm.
 * Returned rows are already in row order; plates within a row are sorted by
 * `id` so the wide member of a pair always renders first.
 */
export function getGalleryRows(): Plate[][] {
  const groups = new Map<number, Plate[]>();
  for (const plate of plates) {
    const list = groups.get(plate.rowGroup) ?? [];
    list.push(plate);
    groups.set(plate.rowGroup, list);
  }
  return Array.from(groups.entries())
    .sort(([a], [b]) => a - b)
    .map(([, row]) => row.sort((a, b) => a.id.localeCompare(b.id)));
}

/**
 * Adjacent plates by editorial gallery order (id ASC).
 * Wraps at the ends so prev/next on the spread page is always defined.
 */
export function getAdjacentPlates(slug: string): { prev: Plate; next: Plate } | undefined {
  const ordered = getPlates();
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return undefined;
  const prev = ordered[(idx - 1 + ordered.length) % ordered.length];
  const next = ordered[(idx + 1) % ordered.length];
  return { prev, next };
}

// Legacy alias to keep older callers compiling until pages are migrated.
// Remove after Task 14.
export const getProjects = getPlates;
export const getProjectBySlug = getPlateBySlug;
export const getProjectSlugs = getPlateSlugs;
