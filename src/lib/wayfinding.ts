import { bySlug } from "@/content/projects";
import { roomById, spaces } from "@/content/rooms";

export type Place = { code: string; name: string; detail?: string; planKey: string };

/** Where am I? Used by the wayfinding strip, the floor plan and the page transition. */
export function placeFor(pathname: string): Place {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean.startsWith("/work/")) {
    const p = bySlug(clean.slice(6));
    if (p) {
      const r = roomById(p.room);
      return { code: `Room ${r.id}`, name: r.name, detail: p.title, planKey: r.id };
    }
  }
  if (clean === "/posters") return { code: "Room 02", name: "Poster Hall", planKey: "02" };
  const s = spaces.find((x) => x.href === clean);
  if (s) return { code: s.code, name: s.name, planKey: s.code };
  return { code: "??", name: "Off the plan", planKey: "00" };
}
