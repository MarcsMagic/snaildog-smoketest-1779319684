/**
 * Typed access to the per-project site.json that the Python renderer
 * dropped at the repo root. Each generated site overwrites this file
 * before deploy.
 */
import siteJson from "../../site.json";

export type ImageRef = {
  slot: string;
  kind: "image" | "video";
  aspectRatio?: string;
  prompt?: string;
  suggestedTool?: string;
  /** Resolved by the renderer to e.g. "/assets/hero_image.jpg" once the
   * operator uploads a file. Empty string means "use placeholder". */
  src?: string;
};

export type CTA = { label: string; href: string };

export type HeroVariant =
  | "image-immersive"
  | "video-loop"
  | "split-image-headline"
  | "editorial-text-left"
  | "asymmetric-overlap"
  | "minimal-typographic";

export type Section =
  | {
      id: "hero";
      variant?: HeroVariant;
      eyebrow?: string;
      headline: string;
      subheadline?: string;
      cta_primary?: CTA;
      cta_secondary?: CTA;
      image?: ImageRef;
    }
  | {
      id: "services" | "menu" | "programs" | "treatments" | "practice-areas";
      kicker?: string;
      headline: string;
      intro?: string;
      items: { title: string; description?: string; image?: ImageRef }[];
    }
  | {
      id: "testimonials";
      headline: string;
      items: { quote: string; author: string; rating?: number; source?: string }[];
    }
  | {
      id: "philosophy" | "about" | "story" | "team";
      kicker?: string;
      headline: string;
      body?: string;
      paragraphs?: string[];
      image?: ImageRef;
    }
  | {
      id: "gallery" | "projects" | "case-studies";
      headline: string;
      intro?: string;
      items: { title?: string; description?: string; image: ImageRef }[];
    }
  | {
      id: "process" | "how-it-works";
      headline: string;
      steps: { title: string; description: string }[];
    }
  | {
      id: "faq";
      headline: string;
      items: { q: string; a: string }[];
    }
  | {
      id: "pricing" | "packages";
      headline: string;
      items: { name: string; price: string; description?: string; features?: string[]; highlighted?: boolean }[];
    }
  | {
      id: "contact";
      headline: string;
      address?: string;
      phone?: string;
      email?: string;
      hours?: string | string[];
      cta?: CTA;
    }
  | {
      id: "cta-banner";
      headline: string;
      subheadline?: string;
      cta: CTA;
    };

export type SiteSpec = {
  meta: {
    name: string;
    industry: string;
    tagline?: string;
    city?: string;
    isDemo?: boolean;
    disclaimerText?: string;
  };
  design: {
    palette: {
      primary: string;
      accent: string;
      background: string;
      foreground: string;
      muted?: string;
    };
    fonts: { display: string; body: string };
    motion_intensity?: "none" | "low" | "medium" | "high";
  };
  sections: Section[];
};

export const site = siteJson as unknown as SiteSpec;
