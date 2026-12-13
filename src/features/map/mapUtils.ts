import type { Observation } from '../observations/types';

export type GeolocatedObservation = Observation & { latitude: number; longitude: number };

/** Vrai si l'observation a des coordonnées GPS valides. */
export function hasCoordinates(obs: Observation): obs is GeolocatedObservation {
  return (
    typeof obs.latitude === 'number' &&
    typeof obs.longitude === 'number' &&
    Number.isFinite(obs.latitude) &&
    Number.isFinite(obs.longitude) &&
    Math.abs(obs.latitude) <= 90 &&
    Math.abs(obs.longitude) <= 180
  );
}

/** Centre de la France métropolitaine, affiché quand aucune observation n'est géolocalisée. */
export const FRANCE_CENTER: [number, number] = [46.6, 2.4];
export const FRANCE_ZOOM = 5;

/** Échappe le HTML pour l'injecter sans risque dans une icône Leaflet. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
