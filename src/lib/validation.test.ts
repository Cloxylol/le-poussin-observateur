import { describe, expect, it } from 'vitest';
import { validateMinNumber, validateRequired } from './validation';

describe('validateRequired', () => {
  it.each([
    ['undefined', undefined],
    ['null', null],
    ['une chaîne vide', ''],
    ['une chaîne faite d’espaces', '   '],
    ['des tabulations et retours à la ligne', '\t\n '],
  ])('renvoie une erreur pour %s', (_label, value) => {
    expect(validateRequired(value, 'Espèce')).toBe('Le champ "Espèce" est obligatoire.');
  });

  it.each([
    ['une chaîne non vide', 'Héron cendré'],
    ['une chaîne entourée d’espaces', '  Merle noir  '],
    ['le nombre 0', 0],
    ['false', false],
    ['un tableau vide', []],
    ['un objet', {}],
  ])('accepte %s', (_label, value) => {
    expect(validateRequired(value, 'Espèce')).toBeUndefined();
  });

  it('reprend le nom du champ dans le message', () => {
    expect(validateRequired('', 'Nom de la sortie')).toBe(
      'Le champ "Nom de la sortie" est obligatoire.'
    );
  });
});

describe('validateMinNumber', () => {
  it('accepte une valeur absente (champ optionnel)', () => {
    expect(validateMinNumber(undefined, 1, 'Nombre')).toBeUndefined();
  });

  it('accepte une valeur égale au minimum', () => {
    expect(validateMinNumber(1, 1, 'Nombre')).toBeUndefined();
  });

  it('accepte une valeur supérieure au minimum', () => {
    expect(validateMinNumber(42, 1, 'Nombre')).toBeUndefined();
  });

  it('renvoie une erreur sous le minimum', () => {
    expect(validateMinNumber(0, 1, 'Nombre')).toBe(
      'Le champ "Nombre" doit être supérieur ou égal à 1.'
    );
  });

  it('gère les nombres négatifs et décimaux', () => {
    expect(validateMinNumber(-3, 0, 'Nombre')).toBe(
      'Le champ "Nombre" doit être supérieur ou égal à 0.'
    );
    expect(validateMinNumber(0.5, 1, 'Nombre')).toBeDefined();
    expect(validateMinNumber(1.5, 1, 'Nombre')).toBeUndefined();
  });

  it('ne signale pas NaN (comportement actuel)', () => {
    // NaN < min est toujours faux : la fonction laisse passer NaN.
    expect(validateMinNumber(Number.NaN, 1, 'Nombre')).toBeUndefined();
  });
});
