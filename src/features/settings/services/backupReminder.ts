import { differenceInCalendarDays, parseISO } from 'date-fns';

const STORAGE_KEY = 'poussin-observateur:lastExportAt';

/** Au-delà de ce nombre de jours sans export, on rappelle de sauvegarder. */
export const BACKUP_REMINDER_DAYS = 30;

export function getLastExportAt(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setLastExportAt(date: Date = new Date()): void {
  try {
    localStorage.setItem(STORAGE_KEY, date.toISOString());
  } catch {
    // Stockage indisponible (navigation privée…) : le rappel restera affiché.
  }
}

export interface BackupStatus {
  /** Jours écoulés depuis le dernier export, ou null s'il n'y en a jamais eu. */
  daysSinceExport: number | null;
  /** Observations créées ou modifiées depuis le dernier export (toutes si jamais exporté). */
  changesSinceExport: number;
  /** Vrai s'il faut afficher un rappel. */
  isDue: boolean;
}

/**
 * Un rappel est dû quand il y a des données non sauvegardées
 * et que le dernier export date de plus de BACKUP_REMINDER_DAYS jours (ou n'a jamais eu lieu).
 */
export function getBackupStatus(
  lastExportAt: string | null,
  observations: { updatedAt: string }[],
  now: Date = new Date()
): BackupStatus {
  const lastExport = lastExportAt ? parseISO(lastExportAt) : null;
  const validLastExport = lastExport && !Number.isNaN(lastExport.getTime()) ? lastExport : null;

  const changesSinceExport = validLastExport
    ? observations.filter((o) => parseISO(o.updatedAt).getTime() > validLastExport.getTime()).length
    : observations.length;

  const daysSinceExport = validLastExport ? differenceInCalendarDays(now, validLastExport) : null;

  const isDue =
    changesSinceExport > 0 && (daysSinceExport === null || daysSinceExport >= BACKUP_REMINDER_DAYS);

  return { daysSinceExport, changesSinceExport, isDue };
}

/** « aujourd'hui », « hier », « il y a 12 jours », ou « jamais ». */
export function formatDaysSince(days: number | null): string {
  if (days === null) return 'jamais';
  if (days <= 0) return "aujourd'hui";
  if (days === 1) return 'hier';
  return `il y a ${days} jours`;
}
