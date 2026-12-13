import { describe, expect, it } from 'vitest';
import { findSpeciesByName, INITIAL_BIRD_SPECIES } from './birdSpecies';
import { normalizeText } from '../lib/search';

describe('INITIAL_BIRD_SPECIES', () => {
  it('contient au moins une centaine d’espèces', () => {
    expect(INITIAL_BIRD_SPECIES.length).toBeGreaterThanOrEqual(100);
  });

  it('a des identifiants uniques au format slug', () => {
    const ids = INITIAL_BIRD_SPECIES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/));
  });

  it('a des noms communs uniques, même sans accents', () => {
    const names = INITIAL_BIRD_SPECIES.map((s) => normalizeText(s.commonName));
    expect(new Set(names).size).toBe(names.length);
  });

  it('renseigne nom scientifique (binôme latin), famille et emoji pour chaque espèce', () => {
    INITIAL_BIRD_SPECIES.forEach((s) => {
      expect(s.scientificName, s.commonName).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
      expect(s.family, s.commonName).toBeTruthy();
      expect(s.emoji, s.commonName).toBeTruthy();
    });
  });

  it('garde les identifiants des espèces de la première version', () => {
    const ids = new Set(INITIAL_BIRD_SPECIES.map((s) => s.id));
    ['martin-pecheur', 'heron-cendre', 'canard-colvert', 'rougegorge-familier', 'nette-rousse'].forEach((id) =>
      expect(ids.has(id), id).toBe(true)
    );
  });
});

describe('findSpeciesByName', () => {
  it('retrouve une espèce sans accents ni majuscules', () => {
    expect(findSpeciesByName('heron cendre')?.scientificName).toBe('Ardea cinerea');
    expect(findSpeciesByName("MARTIN-PÊCHEUR D'EUROPE")?.id).toBe('martin-pecheur');
  });

  it('renvoie undefined pour une espèce inconnue', () => {
    expect(findSpeciesByName('Dodo')).toBeUndefined();
  });
});
