import React from 'react';
import {
  PlaneIcon,
  TrainIcon,
  CalendarIcon,
  UsersIcon,
  MapPinIcon,
  ArrowRightIcon,
  CheckIcon } from
'lucide-react';
import { TravelFormData } from '../AddTravelModal';

interface RequestBriefProps {
  request: TravelFormData;
}

const classLabel: Record<TravelFormData['travelClass'], string> = {
  economy: 'Economy',
  premium: 'Premium Economy',
  business: 'Business'
};

const formatDate = (iso: string) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const formatTime = (time: string) => time || '—';

export function RequestBrief({ request }: RequestBriefProps) {
  const totalTravelers = request.origins.reduce(
    (sum, o) => sum + (o.travelers || 0),
    0
  );
  const isSame = request.travelPattern === 'same';

  const modeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    flight: PlaneIcon,
    train: TrainIcon
  };

  const preferences: { label: string; on: boolean }[] = [
  { label: 'Direct route only', on: request.directOnly },
  { label: 'Baggage included', on: request.baggageIncluded },
  { label: 'Refundable / rebookable', on: request.refundable },
  { label: 'Flexible dates ±1', on: request.flexibleDates }];


  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-1">
            Customer request
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {request.transportModes.length > 0 ?
            request.transportModes.map((m) => {
              const Icon = modeIcons[m] || PlaneIcon;
              return (
                <span
                  key={m}
                  className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    
                    <Icon className="w-3.5 h-3.5" />
                    {m === 'flight' ? 'Flight' : m === 'train' ? 'Train' : m}
                  </span>);

            }) :

            <span className="text-xs text-gray-500">No transport selected</span>
            }
            <span className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">
              {classLabel[request.travelClass]}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Travelers</div>
          <div className="flex items-center gap-1.5 text-gray-900 font-semibold">
            <UsersIcon className="w-4 h-4" />
            {totalTravelers || '—'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2">
          <div className="text-xs text-gray-500 mb-1 flex items-center gap-1.5">
            <MapPinIcon className="w-3.5 h-3.5" />
            Route
          </div>
          {isSame ?
          <div className="flex items-center gap-2 text-sm text-gray-900 font-medium">
              <span>{request.origins[0]?.city || '—'}</span>
              <ArrowRightIcon className="w-4 h-4 text-gray-400" />
              <span>{request.destination || '—'}</span>
            </div> :

          <div className="space-y-1">
              {request.origins.map((o, i) =>
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-gray-900">
                  
                  <span className="font-medium">{o.city || '—'}</span>
                  <span className="text-xs text-gray-500">
                    ({o.travelers} {o.travelers === 1 ? 'traveler' : 'travelers'})
                  </span>
                  <ArrowRightIcon className="w-3.5 h-3.5 text-gray-400" />
                  <span className="font-medium">{request.destination || '—'}</span>
                </div>
            )}
            </div>
          }
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1 flex items-center gap-1.5">
            <CalendarIcon className="w-3.5 h-3.5" />
            Dates
          </div>
          <div className="text-sm text-gray-900">
            <div>
              <span className="font-medium">{formatDate(request.outboundDate)}</span>{' '}
              <span className="text-xs text-gray-500">arr. by {formatTime(request.outboundTime)}</span>
            </div>
            <div>
              <span className="font-medium">{formatDate(request.returnDate)}</span>{' '}
              <span className="text-xs text-gray-500">dep. from {formatTime(request.returnTime)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {preferences.map((p) =>
        <span
          key={p.label}
          className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${
          p.on ?
          'bg-emerald-50 border-emerald-200 text-emerald-700' :
          'bg-gray-50 border-gray-200 text-gray-400 line-through'}`
          }>
            
            {p.on && <CheckIcon className="w-3 h-3" />}
            {p.label}
          </span>
        )}
      </div>

      {request.internalNote &&
      <div className="mt-4 pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 mb-1">Internal note from client</div>
          <div className="text-sm text-gray-700 italic">"{request.internalNote}"</div>
        </div>
      }
    </div>);

}
