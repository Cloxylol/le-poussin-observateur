import React, { Suspense, lazy } from 'react';
import { MapPin } from 'lucide-react';

// Leaflet pèse ~150 Ko : on ne le charge que lorsqu'une carte s'affiche.
const ObservationsMap = lazy(() => import('./ObservationsMap'));

type Props = React.ComponentProps<typeof ObservationsMap>;

export const LazyObservationsMap: React.FC<Props> = (props) => (
  <Suspense
    fallback={
      <div
        className={`rounded-2xl border border-sand-200 bg-sand-100 flex items-center justify-center text-xs text-sage-500 gap-1.5 ${
          props.heightClassName ?? 'h-80'
        }`}
      >
        <MapPin className="w-4 h-4 animate-bounce" /> Chargement de la carte…
      </div>
    }
  >
    <ObservationsMap {...props} />
  </Suspense>
);

export default LazyObservationsMap;
