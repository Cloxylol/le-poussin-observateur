import { describe, expect, it } from 'vitest';
import { importService } from './importService';

// Seuls les cas rejetés avant tout accès à IndexedDB sont testés ici.
describe('importService.importData', () => {
  it('rejette un JSON mal formé', async () => {
    const result = await importService.importData('{ pas du json');
    expect(result.success).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('rejette un fichier d’une autre application', async () => {
    const result = await importService.importData(
      JSON.stringify({ app: 'autre-app', version: 1, data: {} })
    );
    expect(result).toEqual({
      success: false,
      error: "Fichier invalide : ce n'est pas un fichier de sauvegarde Le Poussin Observateur.",
    });
  });

  it('rejette un JSON null', async () => {
    const result = await importService.importData('null');
    expect(result.success).toBe(false);
  });
});
