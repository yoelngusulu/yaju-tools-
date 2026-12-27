/**
 * "36S", "37 M" -> "36", "37". Any other value is returned unchanged.
 * The hemisphere is still taken from its own column or selector.
 */
export function stripZoneSuffix(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const match = value.trim().match(/^(\d{1,2})\s*[C-HJ-NP-X]$/i);
  return match ? match[1] : value;
}
