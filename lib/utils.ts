export type ClassValue = string | false | null | undefined;

/** Tiny classnames joiner (no dependency). */
export function cn(...parts: ClassValue[]): string {
  return parts.filter(Boolean).join(" ");
}

/** French decimal formatting, e.g. 4.6 -> "4,6". */
export function fr(n: number, decimals = 1): string {
  return n.toFixed(decimals).replace(".", ",");
}

/** French relative-time label from an ISO date string. */
export function relFr(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return iso;
  const s = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (s < 60) return "à l'instant";
  const m = Math.floor(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h} h`;
  const d = Math.floor(h / 24);
  if (d < 7) return `il y a ${d} j`;
  const w = Math.floor(d / 7);
  if (w < 5) return `il y a ${w} sem`;
  return new Date(iso).toLocaleDateString("fr-FR");
}
