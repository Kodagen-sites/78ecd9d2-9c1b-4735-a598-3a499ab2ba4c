// Thin accessor over the platform-owned content/asset-manifest.json.
// The manifest is keyed by slot name. These helpers return the resolved
// CDN URL for an image/video slot, or undefined when the slot is absent.

import manifest from "@/content/asset-manifest.json";

type Manifest = {
  images?: Record<string, string>;
  videos?: Record<string, string>;
};

const m = manifest as Manifest;

export function getImage(slot: string): string | undefined {
  return m.images?.[slot];
}

export function getVideo(slot: string): string | undefined {
  return m.videos?.[slot];
}

/** Best-available poster for the hero video. */
export function heroPoster(): string | undefined {
  return getImage("section-hero") ?? getImage("scene-1-start");
}
