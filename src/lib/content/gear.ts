/** One piece of gear in the typographic list. */
export interface GearItem {
  /** Name as written on the site, without any brand logo. */
  readonly name: string;
  /** Optional precision shown after the name. */
  readonly detail?: string;
}

/** Gear grouped by use. */
export interface GearGroup {
  readonly title: string;
  readonly items: readonly GearItem[];
}

/** Full kit, including the pieces left out of the film (lens brands to confirm). */
export const GEAR_GROUPS = [
  {
    title: "Vidéo",
    items: [{ name: "Panasonic Lumix GH6" }, { name: "Leica DG 12-60 mm", detail: "f/2.8-4" }],
  },
  {
    title: "Photo",
    items: [
      { name: "Nikon D7100", detail: "avec poignée MB-D15" },
      { name: "AF Nikkor 50 mm", detail: "f/1.8D" },
    ],
  },
  {
    title: "Optiques",
    items: [{ name: "Zoom 100-300 mm" }, { name: "Grand-angle 10 mm" }],
  },
  {
    title: "Mobile",
    items: [{ name: "iPhone 17 Pro Max" }, { name: "DJI Osmo Mobile 3" }, { name: "Grip Ayex" }],
  },
  {
    title: "Montage & graphisme",
    items: [{ name: "MacBook Pro 13 pouces", detail: "M1" }],
  },
] as const satisfies readonly GearGroup[];

/** Software used for editing, grading, photo and layout. */
export const SOFTWARE = [
  "Final Cut Pro",
  "DaVinci Resolve",
  "Premiere Pro",
  "Lightroom",
  "Lightroom Classic",
  "Photoshop",
  "InDesign",
  "Motion",
  "MotionVFX",
] as const satisfies readonly string[];
