import { describe, expect, it } from 'vitest';
import { isSameText, matchesSearch, normalizeText } from './search';

describe('normalizeText', () => {
  it('retire les accents et met en minuscules', () => {
    expect(normalizeText('Héron Cendré')).toBe('heron cendre');
    expect(normalizeText('Guêpier d’Europe')).toBe('guepier d europe');
  });

  it('déplie les ligatures', () => {
    expect(normalizeText('Héron garde-bœufs')).toBe('heron garde boeufs');
  });

  it('traite tirets, apostrophes et espaces multiples de la même façon', () => {
    expect(normalizeText("  Gallinule   poule-d'eau ")).toBe('gallinule poule d eau');
    expect(normalizeText('Gallinule poule d’eau')).toBe('gallinule poule d eau');
  });
});

describe('matchesSearch', () => {
  it.each([
    ['heron', 'Héron cendré'],
    ['HERON CENDRE', 'Héron cendré'],
    ['crecerelle', 'Faucon crécerelle'],
    ['rouge gorge', 'Rouge-gorge familier'],
    ['rouge gorge', 'Rougegorge familier'],
    ['rougegorge', 'Rouge-gorge familier'],
    ['poule d eau', "Gallinule poule-d'eau"],
    ['boeufs', 'Héron garde-bœufs'],
    ['mesange', 'Mésange charbonnière'],
  ])('« %s » trouve « %s »', (query, text) => {
    expect(matchesSearch(text, query)).toBe(true);
  });

  it('ne trouve pas un texte qui ne contient pas la requête', () => {
    expect(matchesSearch('Merle noir', 'mesange')).toBe(false);
  });

  it('une requête vide ou blanche correspond à tout', () => {
    expect(matchesSearch('Merle noir', '')).toBe(true);
    expect(matchesSearch('Merle noir', '   ')).toBe(true);
    expect(matchesSearch(undefined, '')).toBe(true);
  });

  it('un texte absent ne correspond à aucune requête', () => {
    expect(matchesSearch(undefined, 'lac')).toBe(false);
  });
});

describe('isSameText', () => {
  it('compare sans accents ni casse', () => {
    expect(isSameText('heron cendre', 'Héron cendré')).toBe(true);
    expect(isSameText('Héron cendré', 'Héron pourpré')).toBe(false);
  });
});
