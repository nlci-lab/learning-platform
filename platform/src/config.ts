// What each site (the master site or a course) tells the platform about itself.
// Ids are stable once published (ADR 0002).
import { PATHS } from './paths.ts';

export interface SiteConfig {
  /** Stable id; also the URL path segment for a course, e.g. 'logos'. */
  id: string;
  /** Name shown in the header and the browser tab. */
  title: string;
  /** Default meta description. */
  description: string;
  /** BCP 47 language of the site, e.g. 'en'. */
  lang: string;
  /** Main menu: [path relative to the site base, label]. */
  nav: [string, string][];
  /** Which menu item a page belongs to, when its address does not start with that item's path:
      path prefix → menu path, e.g. { 'glossary/': 'reference/' }. The longest matching prefix wins. */
  sections?: Record<string, string>;
  /** true when the course has its own Practice page (practice/) that lists the micro modules.
      Module and case pages then link back to it; otherwise they link to the course page (learn/). */
  practicePage?: boolean;
  /** Accent colour for light and dark themes. Defaults come from the platform. */
  accent?: { light: string; dark: string };
  /** A short mark before the name in the header, e.g. '𝔓'. */
  mark?: string;
  /** Footer text (HTML). */
  footer?: string;
  /** Shows the "under construction" strip and keeps search engines out. Remove at launch. */
  underConstruction?: boolean;
  /** The "Was this page helpful?" Google Form. Without it, no feedback box is shown. */
  feedback?: FeedbackForm;
  /** Names of the four difficulty levels, level 1 first. Shown with the number: "Level 1 · First steps". */
  levels?: [string, string, string, string];
  /** false when the course has no platform Guides page (guides/): hashtags then show as plain labels. Default true. */
  guidesPage?: boolean;
  /** true: guides in lists (Guides page, course page, related guides) show as small book covers beside their title,
      in the same colour as the cover on the guide's own page. Default false: plain cards. */
  guideCovers?: boolean;
}

export interface FeedbackForm {
  /** Form URL up to (not including) /viewform, e.g. https://docs.google.com/forms/d/e/<id> */
  form: string;
  /** Google Forms entry ids, e.g. 'entry.1446309272'. */
  fields: { page: string; helpful: string; comment: string; name: string };
}

export const defineSite = (c: SiteConfig) => c;

/** The menu item a path belongs to: the longest menu path it starts with (so a page under guide/examples/
    highlights "Examples", not "Guides"). Falls back to the path's first segment. */
export const navItemFor = (site: SiteConfig, path: string) =>
  site.nav.map(([p]) => p).filter((p) => path.startsWith(p)).sort((a, b) => b.length - a.length)[0] ?? path.split('/')[0] + '/';

/** The menu item to mark as current on the page at `path` (relative to the site base).
    A course with `sections` decides by address; any other course uses the item the page names itself. */
export function currentNav(site: SiteConfig, path: string, named?: string): string | undefined {
  if (!site.sections) return named;
  const map: Record<string, string> = { ...Object.fromEntries(site.nav.map(([p]) => [p, p])), ...site.sections };
  const hit = Object.keys(map).filter((p) => path.startsWith(p)).sort((a, b) => b.length - a.length)[0];
  return hit ? map[hit] : named;
}

/** What the menu calls the page at `path`, so crumbs and links use the same name. `fallback` when it is not in the menu. */
export const navLabel = (site: SiteConfig, path: string, fallback: string) =>
  site.nav.find(([p]) => p === path)?.[1] ?? fallback;

/** The page that lists the course's modules and cases: its Practice page, or the course page (learn/). */
export const practiceHome = (site: SiteConfig) =>
  site.practicePage
    ? { path: PATHS.practice, label: navLabel(site, PATHS.practice, 'Practice') }
    : { path: PATHS.learn, label: navLabel(site, PATHS.learn, 'Course') };

/** "Level 2 · Everyday use", or "Level 2" when the site has no level names. */
export const levelName = (site: SiteConfig, level: number) => {
  const name = site.levels?.[level - 1];
  return name ? `Level ${level} · ${name}` : `Level ${level}`;
};
