// Data-shape-compatible stub for the CMS-backed content loader.
//
// On the full platform this reads editable content overrides from Supabase.
// This public-site build ships without the admin/DB layer, so it always
// returns null and callers fall back to the static `siteConfig`. Keeping the
// signature here means wiring the DB later is a drop-in swap — no call-site
// changes.

export type SiteContentOverride = Record<string, unknown> | null;

export async function getSiteContent(): Promise<SiteContentOverride> {
  return null;
}

export function getSiteContentSync(): SiteContentOverride {
  return null;
}
