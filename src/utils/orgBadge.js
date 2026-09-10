// Short badge text for an organization card (Pakistan Jobs' "browse by
// organization" directory, mirroring Government Jobs' country-code badges).
// Rather than a hand-maintained map that needs a new entry every time a
// commission gets added (BPSC now, PPSC/SPSC/FPSC/KPPSC and individual
// departments later), this pulls the parenthetical abbreviation already in
// the organization name — e.g. "Balochistan Public Service Commission
// (BPSC)" -> "BPSC" — and falls back to initials of the significant words
// for anything that doesn't have one, e.g. "Pakistan Railways" -> "PR".
const STOPWORDS = new Set(["of", "the", "and", "for", "in", "on", "&"]);

export function orgBadge(organization) {
  const name = organization || "";

  const parenMatch = name.match(/\(([A-Z]{2,8})\)/);
  if (parenMatch) return parenMatch[1];

  const initials = name
    .replace(/\([^)]*\)/g, "") // drop any (non-uppercase) parenthetical first
    .split(/\s+/)
    .filter((word) => word && !STOPWORDS.has(word.toLowerCase()))
    .map((word) => word[0]?.toUpperCase())
    .filter(Boolean)
    .slice(0, 4)
    .join("");

  return initials || "—";
}
