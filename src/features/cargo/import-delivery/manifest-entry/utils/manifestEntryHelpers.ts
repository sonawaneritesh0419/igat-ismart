import type { ManifestEntryLine } from "../types/manifestEntry.types";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateManifestEntry(values: { lines?: Partial<ManifestEntryLine>[] }) {
  return {
    // bharlelya olinchi sankhya
    numberOfAwbs: String((values.lines ?? []).filter((line) => Object.values(line ?? {}).some((cell) => String(cell ?? "").trim() !== "")).length),
  };
}
