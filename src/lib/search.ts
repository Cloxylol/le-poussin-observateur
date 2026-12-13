/**
 * Normalise un texte pour la recherche : minuscules, sans accents,
 * ligatures dépliées (œ → oe), tirets et apostrophes remplacés par des espaces.
 * « Gallinule poule-d’eau » et « gallinule poule d eau » deviennent identiques.
 */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/['’‘`\-_.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Vrai si `text` contient `query`, sans tenir compte de la casse ni des accents. Une requête vide correspond à tout. */
export function matchesSearch(text: string | undefined, query: string): boolean {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return true;
  if (!text) return false;
  const normalizedText = normalizeText(text);
  if (normalizedText.includes(normalizedQuery)) return true;
  // « rouge gorge » doit aussi trouver « Rougegorge » : on compare sans espaces.
  return normalizedText.replace(/ /g, '').includes(normalizedQuery.replace(/ /g, ''));
}

/** Vrai si les deux textes désignent la même chose une fois normalisés. */
export function isSameText(a: string, b: string): boolean {
  return normalizeText(a) === normalizeText(b);
}
