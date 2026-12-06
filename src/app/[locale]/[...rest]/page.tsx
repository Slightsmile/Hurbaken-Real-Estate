import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched routes inside a locale so they render the
 * localized not-found page instead of the unlocalized global one.
 */
export default function CatchAllPage() {
  notFound();
}
