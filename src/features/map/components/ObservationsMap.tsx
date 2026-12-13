import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { findSpeciesByName } from '../../../data/birdSpecies';
import { formatDate } from '../../../lib/date';
import { escapeHtml, FRANCE_CENTER, FRANCE_ZOOM, hasCoordinates } from '../mapUtils';
import type { Observation } from '../../observations/types';

interface ObservationsMapProps {
  observations: Observation[];
  /** Classe de hauteur Tailwind du conteneur, ex. "h-64". */
  heightClassName?: string;
  /** Zoom utilisé quand une seule observation est affichée. */
  singleZoom?: number;
  /** Affiche un lien « Voir la fiche » dans les bulles. */
  showDetailLink?: boolean;
  /** Zoom à la molette (désactivé pour une carte au milieu d'une page qui défile). */
  scrollWheelZoom?: boolean;
}

const iconCache = new Map<string, L.DivIcon>();

function getEmojiIcon(emoji: string): L.DivIcon {
  let icon = iconCache.get(emoji);
  if (!icon) {
    icon = L.divIcon({
      className: 'poussin-marker',
      html: `<span>${escapeHtml(emoji)}</span>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -16],
    });
    iconCache.set(emoji, icon);
  }
  return icon;
}

/** Recadre la carte sur les marqueurs quand la liste change. */
const FitToMarkers: React.FC<{ points: [number, number][]; singleZoom: number }> = ({ points, singleZoom }) => {
  const map = useMap();
  // Une clé texte : on ne recadre que si les coordonnées changent vraiment, pas à chaque rendu.
  const key = points.map((p) => p.join(',')).join('|');

  useEffect(() => {
    const pts: [number, number][] = key
      ? key.split('|').map((p) => p.split(',').map(Number) as [number, number])
      : [];
    if (pts.length === 0) {
      map.setView(FRANCE_CENTER, FRANCE_ZOOM);
    } else if (pts.length === 1) {
      map.setView(pts[0], singleZoom);
    } else {
      map.fitBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 15 });
    }
  }, [map, key, singleZoom]);

  return null;
};

export const ObservationsMap: React.FC<ObservationsMapProps> = ({
  observations,
  heightClassName = 'h-80',
  singleZoom = 14,
  showDetailLink = true,
  scrollWheelZoom = true,
}) => {
  const geolocated = useMemo(() => observations.filter(hasCoordinates), [observations]);
  const points = useMemo<[number, number][]>(
    () => geolocated.map((o) => [o.latitude, o.longitude]),
    [geolocated]
  );

  return (
    // `isolate` garde les calques Leaflet sous l'en-tête et la barre de navigation.
    <div className={`isolate relative rounded-2xl overflow-hidden border border-sand-200 shadow-sm ${heightClassName}`}>
      <MapContainer
        center={FRANCE_CENTER}
        zoom={FRANCE_ZOOM}
        scrollWheelZoom={scrollWheelZoom}
        className="h-full w-full bg-sand-100"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <FitToMarkers points={points} singleZoom={singleZoom} />
        {geolocated.map((obs) => {
          const species = findSpeciesByName(obs.speciesName);
          return (
            <Marker
              key={obs.id}
              position={[obs.latitude, obs.longitude]}
              icon={getEmojiIcon(species?.emoji || '🪶')}
            >
              <Popup>
                <div className="font-sans min-w-[140px]">
                  <p className="font-serif font-bold text-sage-950 text-sm leading-tight">{obs.speciesName}</p>
                  {species?.scientificName && (
                    <p className="text-[11px] italic text-sage-500">{species.scientificName}</p>
                  )}
                  <p className="text-xs text-sage-700 mt-1">{formatDate(obs.observedAt, 'dd MMM yyyy, HH:mm')}</p>
                  {obs.locationName && <p className="text-xs text-sage-600">{obs.locationName}</p>}
                  {showDetailLink && (
                    <Link
                      to={`/observations/${obs.id}`}
                      className="inline-block mt-1.5 text-xs font-semibold text-terracotta-600"
                    >
                      Voir la fiche →
                    </Link>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default ObservationsMap;
