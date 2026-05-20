/**
 * Build the inline CSS variable block that paints the site in its
 * per-project palette + fonts. Used once in Site.astro.
 */
import type { SiteSpec } from "./site";

const MOTION_MAP: Record<NonNullable<SiteSpec["design"]["motion_intensity"]>, number> = {
  none: 0,
  low: 0.5,
  medium: 1,
  high: 1.4,
};

/** Generate the `<style>` block injected at the top of every page. */
export function buildThemeCss(spec: SiteSpec): string {
  const p = spec.design.palette;
  const f = spec.design.fonts;
  const motion = MOTION_MAP[spec.design.motion_intensity ?? "medium"];

  // Apple-style fallback stacks so the site never looks broken if the
  // chosen webfont fails to load.
  const displayStack = `"${f.display}", "Inter", system-ui, -apple-system, sans-serif`;
  const bodyStack = `"${f.body}", "Inter", system-ui, -apple-system, sans-serif`;

  return `:root{
    --color-primary: ${p.primary};
    --color-accent: ${p.accent};
    --color-bg: ${p.background};
    --color-fg: ${p.foreground};
    --color-muted: ${p.muted ?? "#64748b"};
    --font-display: ${displayStack};
    --font-body: ${bodyStack};
    --motion: ${motion};
  }`;
}

/** Map a font name to the Google Fonts URL fragment. */
export function fontHref(spec: SiteSpec): string {
  const families = new Set<string>();
  for (const name of [spec.design.fonts.display, spec.design.fonts.body]) {
    if (name) families.add(name.replace(/\s+/g, "+"));
  }
  if (families.size === 0) return "";
  // Premium weight set per family — large display + comfortable body weights.
  const familyParams = [...families].map((f) => `family=${f}:wght@300;400;500;600;700;800`).join("&");
  return `https://fonts.googleapis.com/css2?${familyParams}&display=swap`;
}
