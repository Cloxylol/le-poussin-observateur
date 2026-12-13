import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ChevronLeft, MapPinOff, WifiOff } from 'lucide-react';
import { db } from '../../../db/database';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import LazyObservationsMap from '../components/LazyObservationsMap';
import { hasCoordinates } from '../mapUtils';

export const MapPage: React.FC = () => {
  const navigate = useNavigate();
  const [outingId, setOutingId] = useState('');

  const observations = useLiveQuery(() => db.observations.orderBy('observedAt').reverse().toArray()) || [];
  const outings = useLiveQuery(() => db.outings.orderBy('startedAt').reverse().toArray()) || [];

  const visible = outingId ? observations.filter((o) => o.outingId === outingId) : observations;
  const geolocatedCount = visible.filter(hasCoordinates).length;
  const missingCount = visible.length - geolocatedCount;
  const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;

  return (
    <div className="flex flex-col gap-4 py-4 px-4 font-sans">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="p-1 text-sage-600 hover:text-sage-900"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-serif font-bold text-sage-950">Carte des observations</h1>
      </div>

      {outings.length > 0 && (
        <Select
          label="Sortie"
          value={outingId}
          onChange={(e) => setOutingId(e.target.value)}
          options={[
            { value: '', label: 'Toutes les observations' },
            ...outings.map((o) => ({ value: o.id, label: o.name })),
          ]}
        />
      )}

      {isOffline && (
        <div className="flex items-center gap-2 text-xs text-river-800 bg-river-50 border border-river-100 rounded-xl px-3 py-2">
          <WifiOff className="w-4 h-4 flex-shrink-0" />
          Hors ligne : le fond de carte ne peut pas se charger, mais tes observations restent enregistrées.
        </div>
      )}

      <LazyObservationsMap observations={visible} heightClassName="h-[60vh]" />

      <p className="text-xs text-sage-600 flex items-center gap-1.5 px-1">
        {geolocatedCount} {geolocatedCount > 1 ? 'observations géolocalisées' : 'observation géolocalisée'}
        {missingCount > 0 && (
          <span className="flex items-center gap-1 text-sage-400">
            · <MapPinOff className="w-3.5 h-3.5" /> {missingCount} sans position
          </span>
        )}
      </p>
    </div>
  );
};

export default MapPage;
