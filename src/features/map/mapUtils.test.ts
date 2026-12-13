import { describe, expect, it } from 'vitest';
import { escapeHtml, hasCoordinates } from './mapUtils';
import type { Observation } from '../observations/types';

const base: Observation = {
  id: '1',
  speciesName: 'Héron cendré',
  observedAt: '2026-05-14T08:00:00.000Z',
  createdAt: '2026-05-14T08:00:00.000Z',
  updatedAt: '2026-05-14T08:00:00.000Z',
};

describe('hasCoordinates', () => {
  it('accepte des coordonnées valides, zéro compris', () => {
    expect(hasCoordinates({ ...base, latitude: 45.76, longitude: 4.83 })).toBe(true);
    expect(hasCoordinates({ ...base, latitude: 0, longitude: 0 })).toBe(true);
  });

  it('refuse une observation sans coordonnées ou incomplète', () => {
    expect(hasCoordinates(base)).toBe(false);
    expect(hasCoordinates({ ...base, latitude: 45.76 })).toBe(false);
  });

  it('refuse des coordonnées hors limites ou NaN', () => {
    expect(hasCoordinates({ ...base, latitude: 120, longitude: 4 })).toBe(false);
    expect(hasCoordinates({ ...base, latitude: 45, longitude: -200 })).toBe(false);
    expect(hasCoordinates({ ...base, latitude: Number.NaN, longitude: 4 })).toBe(false);
  });
});

describe('escapeHtml', () => {
  it('échappe les caractères HTML', () => {
    expect(escapeHtml(`<img src=x onerror="a">&'`)).toBe(
      '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;'
    );
  });
});
