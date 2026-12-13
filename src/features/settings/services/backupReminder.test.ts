import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BACKUP_REMINDER_DAYS,
  formatDaysSince,
  getBackupStatus,
  getLastExportAt,
  setLastExportAt,
} from './backupReminder';

const NOW = new Date('2026-12-13T12:00:00');
const obs = (updatedAt: string) => ({ updatedAt });

describe('getBackupStatus', () => {
  it('pas de rappel sans observation', () => {
    expect(getBackupStatus(null, [], NOW)).toEqual({
      daysSinceExport: null,
      changesSinceExport: 0,
      isDue: false,
    });
  });

  it('rappel si des observations existent et qu’aucun export n’a été fait', () => {
    const status = getBackupStatus(null, [obs('2026-12-01T10:00:00'), obs('2026-12-10T10:00:00')], NOW);
    expect(status).toEqual({ daysSinceExport: null, changesSinceExport: 2, isDue: true });
  });

  it('pas de rappel si l’export est récent', () => {
    const status = getBackupStatus('2026-12-01T09:00:00', [obs('2026-12-05T10:00:00')], NOW);
    expect(status.daysSinceExport).toBe(12);
    expect(status.changesSinceExport).toBe(1);
    expect(status.isDue).toBe(false);
  });

  it(`rappel à partir de ${BACKUP_REMINDER_DAYS} jours s’il y a des changements`, () => {
    const status = getBackupStatus('2026-11-13T09:00:00', [obs('2026-11-20T10:00:00')], NOW);
    expect(status.daysSinceExport).toBe(30);
    expect(status.isDue).toBe(true);
  });

  it('pas de rappel si rien n’a changé depuis le dernier export, même ancien', () => {
    const status = getBackupStatus('2026-06-01T09:00:00', [obs('2026-05-20T10:00:00')], NOW);
    expect(status.daysSinceExport).toBeGreaterThan(BACKUP_REMINDER_DAYS);
    expect(status.changesSinceExport).toBe(0);
    expect(status.isDue).toBe(false);
  });

  it('traite une date d’export illisible comme « jamais »', () => {
    const status = getBackupStatus('pas une date', [obs('2026-12-01T10:00:00')], NOW);
    expect(status.daysSinceExport).toBeNull();
    expect(status.isDue).toBe(true);
  });
});

describe('formatDaysSince', () => {
  it.each([
    [null, 'jamais'],
    [0, "aujourd'hui"],
    [1, 'hier'],
    [42, 'il y a 42 jours'],
  ])('%s → %s', (days, expected) => {
    expect(formatDaysSince(days)).toBe(expected);
  });
});

describe('getLastExportAt / setLastExportAt', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('mémorise la date du dernier export', () => {
    expect(getLastExportAt()).toBeNull();
    setLastExportAt(new Date('2026-12-13T10:00:00Z'));
    expect(getLastExportAt()).toBe('2026-12-13T10:00:00.000Z');
  });

  it('ne plante pas si le stockage est indisponible', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('bloqué');
      },
      setItem: () => {
        throw new Error('bloqué');
      },
    });
    expect(getLastExportAt()).toBeNull();
    expect(() => setLastExportAt()).not.toThrow();
  });
});
