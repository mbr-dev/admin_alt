const NAME_PARTICLES = new Set(["de", "da", "do", "das", "dos", "e", "di", "del"]);

function normalizeNameWords(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !NAME_PARTICLES.has(word));
}

export function buildUserSuffixFromName(name: string) {
  const words = normalizeNameWords(name);
  if (words.length === 0) return "";

  const [firstName, ...surnames] = words;
  return `${firstName}${surnames.map((word) => word[0]).join("")}`;
}

export function sanitizeUserSuffix(value: string) {
  if (value.includes(" ")) return buildUserSuffixFromName(value);

  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function buildUserPrefix(unitDescription: string) {
  const words = unitDescription
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "";
  if (words.length >= 3) return `${words[0][0]}${words[1][0]}${words[2][0]}_`;
  if (words.length === 2) return `${words[0][0]}${words[1].slice(0, 2)}_`;
  return `${words[0].slice(0, 3)}_`;
}
