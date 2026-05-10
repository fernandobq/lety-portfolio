export type PlateLayout =
  | "bleed"
  | "pair-wide"
  | "pair-narrow"
  | "bleed-tall"
  | "crops"
  | "offset"
  | "tail";

export type PlateTitle = {
  before?: string;
  emphasis: string;
  after?: string;
};

export type PlateCrop = {
  ox: string;
  oy: string;
  scale: number;
  caption: string;
  parallax: number;
};

export type Plate = {
  slug: string;
  id: string;
  number: string;
  title: PlateTitle;
  meta: string;
  date: string;
  notes: string[];
  blurb?: string;
  thumbnail: string;
  layout: PlateLayout;
  rowGroup: number;
  parallax: number;
  crops?: PlateCrop[];
};

// Legacy alias kept temporarily so any in-flight code that imports `Project`
// continues to compile while pages migrate. Remove after Task 14.
export type Project = Plate;
