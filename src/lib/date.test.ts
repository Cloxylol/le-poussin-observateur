import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatDate, formatRelativeTime, formatTime, getNowISO } from './date';

// Dates sans fuseau : parseISO les lit en heure locale, donc les tests ne dépendent pas du TZ.
const SAMPLE = '2026-05-14T08:05:00';

describe('formatDate', () => {
  it('formate en français avec le format par défaut', () => {
    expect(formatDate(SAMPLE)).toBe('14 mai 2026 à 08:05');
  });

  it('accepte un format personnalisé', () => {
    expect(formatDate(SAMPLE, 'EEEE d MMMM')).toBe('jeudi 14 mai');
  });

  it('renvoie la chaîne d’origine si la date est invalide', () => {
    expect(formatDate('pas une date')).toBe('pas une date');
  });
});

describe('formatTime', () => {
  it('renvoie l’heure au format HH:mm', () => {
    expect(formatTime(SAMPLE)).toBe('08:05');
  });

  it('renvoie une chaîne vide si la date est invalide', () => {
    expect(formatTime('n’importe quoi')).toBe('');
  });
});

describe('formatRelativeTime', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('exprime l’écart en français', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-05-14T11:05:00'));
    expect(formatRelativeTime(SAMPLE)).toBe('il y a environ 3 heures');
  });

  it('renvoie la chaîne d’origine si la date est invalide', () => {
    expect(formatRelativeTime('???')).toBe('???');
  });
});

describe('getNowISO', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renvoie l’instant courant au format ISO UTC', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-13T10:00:00Z'));
    expect(getNowISO()).toBe('2026-12-13T10:00:00.000Z');
  });
});
