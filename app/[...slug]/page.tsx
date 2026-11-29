import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "../page";

/**
 * Deep links for the workspace.
 *
 * The hub is a single client component, but every destination gets a real URL
 * so a folder can be bookmarked, shared or opened in a new tab:
 *
 *   /materials
 *   /materials/sem-2
 *   /materials/sem-2/electrical-machines
 *   /materials/sem-2/electrical-machines/notes
 *   /pyqs/sem-2/electrical-machines/mid-sem
 *
 * Anything else returns a real 404 instead of silently rendering the overview.
 */

const SECTION_SLUGS: Record<string, string> = {
  materials: "Study materials",
  pyqs: "PYQs",
  announcements: "Announcements",
  assignments: "Assignments",
  guide: "Help & guide",
};

const SUBFOLDER_SLUGS = new Set(["notes", "lectures", "e-books", "syllabus"]);
const EXAM_SLUGS = new Set(["mid-sem", "end-sem"]);

function titleize(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

/** Returns the section name when the path is a valid workspace destination. */
function validate(parts: string[]): string | null {
  const [root, semester, subject, leaf] = parts;
  const section = SECTION_SLUGS[root];
  if (!section) return null;

  if (!semester) return parts.length === 1 ? section : null;

  const supportsFolders = section === "Study materials" || section === "PYQs";
  if (!supportsFolders) return null;
  if (!/^sem-[1-8]$/.test(semester)) return null;
  if (!subject) return parts.length === 2 ? section : null;
  if (!leaf) return parts.length === 3 ? section : null;
  if (parts.length > 4) return null;

  const leafIsKnown = section === "Study materials" ? SUBFOLDER_SLUGS.has(leaf) : EXAM_SLUGS.has(leaf);
  return leafIsKnown ? section : null;
}

export function generateStaticParams() {
  return Object.keys(SECTION_SLUGS).map((slug) => ({ slug: [slug] }));
}

export function generateMetadata({ params }: { params: { slug: string[] } }): Metadata {
  const parts = params.slug ?? [];
  if (!validate(parts)) return {};

  const labels = [SECTION_SLUGS[parts[0]]];
  for (const part of parts.slice(1)) {
    labels.push(/^sem-[1-8]$/.test(part) ? `Semester ${part.slice(4)}` : titleize(part));
  }

  return { title: `${labels.join(" · ")} | IIEST EE'30` };
}

export default function WorkspacePage({ params }: { params: { slug: string[] } }) {
  if (!validate(params.slug ?? [])) notFound();
  return <Home />;
}
