import React, { useMemo, useState } from 'react';
import {
  PlusIcon,
  UsersIcon,
  LeafIcon,
  SparklesIcon,
  ChevronDownIcon,
  ArrowRightIcon,
  PlaneIcon } from
'lucide-react';
import { TravelFormData } from '../AddTravelModal';
import { RequestBrief } from './RequestBrief';
import { OfferAlternativeCard } from './OfferAlternativeCard';
import {
  OfferAlternative,
  OriginOfferGroup,
  FlightLeg,
  CabinClass,
  TicketFlexibility } from
'./types';

interface TravelOfferSpecificationProps {
  request: TravelFormData;
}

const MAX_ALTERNATIVES = 3;

const makeId = () =>
`alt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const cityToAirport: Record<string, string> = {
  stockholm: 'ARN',
  gothenburg: 'GOT',
  göteborg: 'GOT',
  malmö: 'MMX',
  malmo: 'MMX',
  copenhagen: 'CPH',
  oslo: 'OSL',
  helsinki: 'HEL'
};

const airportFor = (city: string) =>
cityToAirport[city.trim().toLowerCase()] || city.slice(0, 3).toUpperCase();

const inHours = (hours: number) => {
  const d = new Date(Date.now() + hours * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

const cabinFromRequest = (c: TravelFormData['travelClass']): CabinClass =>
c === 'business' ?
'Business' :
c === 'premium' ?
'Premium Economy' :
'Economy';

const formatShortDate = (iso: string) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short'
  });
};

const buildSeedAlternative = (
options: {
  carrier: string;
  ticketType: string;
  cabin: CabinClass;
  fromAirport: string;
  toAirport: string;
  outDep: string;
  outArr: string;
  inDep: string;
  inArr: string;
  pricePerTraveler: number;
  fees: number;
  co2PerTravelerKg: number;
  validHours: number;
  flexibility: TicketFlexibility;
  flightNumberOut: string;
  flightNumberIn: string;
  notes?: string;
})
: OfferAlternative => ({
  id: makeId(),
  carrier: options.carrier,
  cabinClass: options.cabin,
  ticketType: options.ticketType,
  flexibility: options.flexibility,
  baggageIncluded:
  options.cabin !== 'Economy' ||
  options.ticketType.toLowerCase().includes('flex'),
  outbound: {
    fromAirport: options.fromAirport,
    toAirport: options.toAirport,
    departureTime: options.outDep,
    arrivalTime: options.outArr,
    stops: 0,
    flightNumber: options.flightNumberOut
  },
  inbound: {
    fromAirport: options.toAirport,
    toAirport: options.fromAirport,
    departureTime: options.inDep,
    arrivalTime: options.inArr,
    stops: 0,
    flightNumber: options.flightNumberIn
  },
  pricePerTraveler: options.pricePerTraveler,
  fees: options.fees,
  co2PerTravelerKg: options.co2PerTravelerKg,
  validUntil: inHours(options.validHours),
  notes: options.notes || ''
});

const buildSeedAlternatives = (
fromAirport: string,
toAirport: string,
cabin: CabinClass)
: OfferAlternative[] => [
buildSeedAlternative({
  carrier: 'SAS',
  ticketType: 'Economy Flex',
  cabin,
  fromAirport,
  toAirport,
  outDep: '09:25',
  outArr: '10:35',
  inDep: '18:00',
  inArr: '19:10',
  pricePerTraveler: 1850,
  fees: 215,
  co2PerTravelerKg: 75,
  validHours: 4,
  flexibility: 'fully',
  flightNumberOut: 'SK418',
  flightNumberIn: 'SK425',
  notes:
  'Hand luggage 8kg incl. Checked bag 23kg incl. Free changes up to 2h before departure.'
}),
buildSeedAlternative({
  carrier: 'Norwegian',
  ticketType: 'LowFare',
  cabin,
  fromAirport,
  toAirport,
  outDep: '07:55',
  outArr: '09:05',
  inDep: '19:25',
  inArr: '20:35',
  pricePerTraveler: 1450,
  fees: 215,
  co2PerTravelerKg: 80,
  validHours: 2,
  flexibility: 'none',
  flightNumberOut: 'DY731',
  flightNumberIn: 'DY738',
  notes: 'Hand luggage 10kg incl. Checked bag from 250 SEK per leg.'
})];


const GRID_COLS =
'grid-cols-[40px_minmax(0,1.4fr)_140px_180px_minmax(0,1fr)]';

export function TravelOfferSpecification({
  request
}: TravelOfferSpecificationProps) {
  const isSame = request.travelPattern === 'same';
  const cabin = cabinFromRequest(request.travelClass);
  const toAirport = airportFor(request.destination);

  const [groups, setGroups] = useState<OriginOfferGroup[]>(() => {
    if (isSame) {
      const fromCity = request.origins[0]?.city || 'Stockholm';
      const fromAirport = airportFor(fromCity);
      const travelers =
      request.origins.reduce((s, o) => s + (o.travelers || 0), 0) || 1;
      return [
      {
        key: 'same',
        originCity: fromCity,
        travelers,
        alternatives: buildSeedAlternatives(fromAirport, toAirport, cabin)
      }];

    }
    return request.origins.map((o, idx) => ({
      key: `origin-${idx}`,
      originCity: o.city || `Origin ${idx + 1}`,
      travelers: o.travelers || 1,
      alternatives: buildSeedAlternatives(airportFor(o.city || ''), toAirport, cabin)
    }));
  });

  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => {
    if (isSame) return new Set(['same']);
    const first = request.origins[0] ? 'origin-0' : null;
    return new Set(first ? [first] : []);
  });

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);else
      next.add(key);
      return next;
    });
  };

  const updateAlternative = (
  groupKey: string,
  altId: string,
  updates: Partial<OfferAlternative>) =>
  {
    setGroups((prev) =>
    prev.map((g) =>
    g.key !== groupKey ?
    g :
    {
      ...g,
      alternatives: g.alternatives.map((a) =>
      a.id === altId ? { ...a, ...updates } : a
      )
    }
    )
    );
  };

  const updateLeg = (
  groupKey: string,
  altId: string,
  leg: 'outbound' | 'inbound',
  updates: Partial<FlightLeg>) =>
  {
    setGroups((prev) =>
    prev.map((g) =>
    g.key !== groupKey ?
    g :
    {
      ...g,
      alternatives: g.alternatives.map((a) =>
      a.id !== altId ? a : { ...a, [leg]: { ...a[leg], ...updates } }
      )
    }
    )
    );
  };

  const addAlternative = (groupKey: string) => {
    setGroups((prev) =>
    prev.map((g) => {
      if (g.key !== groupKey || g.alternatives.length >= MAX_ALTERNATIVES)
      return g;
      const fromAirport = airportFor(g.originCity);
      const fresh: OfferAlternative = {
        id: makeId(),
        carrier: '',
        cabinClass: cabin,
        ticketType: '',
        flexibility: 'rebookable',
        baggageIncluded: true,
        outbound: {
          fromAirport,
          toAirport,
          departureTime: '',
          arrivalTime: '',
          stops: 0,
          flightNumber: ''
        },
        inbound: {
          fromAirport: toAirport,
          toAirport: fromAirport,
          departureTime: '',
          arrivalTime: '',
          stops: 0,
          flightNumber: ''
        },
        pricePerTraveler: 0,
        fees: 215,
        co2PerTravelerKg: 0,
        validUntil: inHours(6),
        notes: ''
      };
      return { ...g, alternatives: [...g.alternatives, fresh] };
    })
    );
  };

  const removeAlternative = (groupKey: string, altId: string) => {
    setGroups((prev) =>
    prev.map((g) =>
    g.key !== groupKey ?
    g :
    { ...g, alternatives: g.alternatives.filter((a) => a.id !== altId) }
    )
    );
  };

  const summary = useMemo(() => {
    const allAlts = groups.flatMap((g) =>
    g.alternatives.map((a) => ({ alt: a, travelers: g.travelers }))
    );
    if (allAlts.length === 0) {
      return { count: 0, min: 0, max: 0, lowestCo2: 0 };
    }
    const totals = allAlts.map(
      ({ alt, travelers }) => (alt.pricePerTraveler + alt.fees) * travelers
    );
    const co2 = allAlts.map(({ alt }) => alt.co2PerTravelerKg);
    return {
      count: allAlts.length,
      min: Math.min(...totals),
      max: Math.max(...totals),
      lowestCo2: Math.min(...co2)
    };
  }, [groups]);

  const computeGroupSummary = (group: OriginOfferGroup) => {
    if (group.alternatives.length === 0) {
      return { priceMin: 0, priceMax: 0, lowestCo2: 0 };
    }
    const totals = group.alternatives.map(
      (a) => (a.pricePerTraveler + a.fees) * group.travelers
    );
    const co2 = group.alternatives.map((a) => a.co2PerTravelerKg);
    return {
      priceMin: Math.min(...totals),
      priceMax: Math.max(...totals),
      lowestCo2: Math.min(...co2)
    };
  };

  return (
    <div>
      <RequestBrief request={request} />

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <div
          className={`grid ${GRID_COLS} gap-3 px-4 py-2.5 text-[11px] uppercase tracking-wide font-semibold text-gray-500 bg-gray-50 border-b border-gray-200`}>
          
          <div></div>
          <div>Travel</div>
          <div>Travelers</div>
          <div>Dates</div>
          <div>Price range</div>
        </div>

        {groups.map((group, gIdx) => {
          const expanded = expandedGroups.has(group.key);
          const gs = computeGroupSummary(group);
          const priceLabel =
          group.alternatives.length === 0 ?
          '—' :
          gs.priceMin === gs.priceMax ?
          `${gs.priceMin.toLocaleString('sv-SE')} SEK` :
          `${gs.priceMin.toLocaleString('sv-SE')} – ${gs.priceMax.toLocaleString('sv-SE')} SEK`;

          return (
            <div
              key={group.key}
              className={gIdx > 0 ? 'border-t border-gray-200' : ''}>
              
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                className={`w-full grid ${GRID_COLS} gap-3 px-4 py-4 text-left items-center transition-colors ${
                expanded ?
                'bg-white border-b border-gray-200' :
                'bg-white hover:bg-gray-50'}`
                }>
                
                <div className="flex justify-center">
                  <ChevronDownIcon
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                    expanded ? '' : '-rotate-90'}`
                    } />
                  
                </div>
                <div className="flex items-center gap-2 min-w-0">
                  <PlaneIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="font-semibold text-gray-900 truncate">
                    {group.originCity}
                  </span>
                  <ArrowRightIcon className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700 truncate">
                    {request.destination || '—'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-700">
                  <UsersIcon className="w-3.5 h-3.5 text-gray-400" />
                  {group.travelers}{' '}
                  {group.travelers === 1 ? 'traveler' : 'travelers'}
                </div>
                <div className="text-sm text-gray-700">
                  {formatShortDate(request.outboundDate)}
                  {request.returnDate &&
                  request.returnDate !== request.outboundDate &&
                  <> – {formatShortDate(request.returnDate)}</>
                  }
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    {group.alternatives.length > 0 ?
                    <>
                        <div className="text-sm font-semibold text-gray-900">
                          {priceLabel}
                        </div>
                        <div className="text-[11px] text-emerald-700 flex items-center gap-1">
                          <LeafIcon className="w-3 h-3" />
                          from {gs.lowestCo2.toLocaleString('sv-SE')} kg CO₂
                        </div>
                      </> :

                    <span className="text-xs text-orange-600 font-medium">
                        No options yet
                      </span>
                    }
                  </div>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                    group.alternatives.length === 0 ?
                    'bg-orange-100 text-orange-700' :
                    'bg-emerald-100 text-emerald-700'}`
                    }>
                    
                    {group.alternatives.length}/{MAX_ALTERNATIVES} options
                  </span>
                </div>
              </button>

              {expanded &&
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 last:border-b-0">
                  <div className="space-y-3">
                    {group.alternatives.map((alt, idx) =>
                  <OfferAlternativeCard
                    key={alt.id}
                    alternative={alt}
                    travelers={group.travelers}
                    index={idx}
                    onChange={(u) => updateAlternative(group.key, alt.id, u)}
                    onChangeLeg={(leg, u) =>
                    updateLeg(group.key, alt.id, leg, u)
                    }
                    onRemove={() => removeAlternative(group.key, alt.id)}
                    canRemove={group.alternatives.length > 1} />

                  )}
                  </div>

                  {group.alternatives.length < MAX_ALTERNATIVES &&
                <button
                  type="button"
                  onClick={() => addAlternative(group.key)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  
                      <PlusIcon className="w-4 h-4" />
                      Add another Option
                    </button>
                }
                </div>
              }
            </div>);

        })}
      </div>

      <div className="mt-6 bg-gray-900 text-white rounded-lg p-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-[#a78bfa]" />
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">
                Offer summary
              </div>
              <div className="text-sm font-semibold">
                {summary.count}{' '}
                {summary.count === 1 ? 'option' : 'options'} prepared
                {' · '}
                {groups.length} {groups.length === 1 ? 'group' : 'groups'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div>
              <div className="text-xs text-gray-400">Price range</div>
              <div className="font-semibold">
                {summary.count > 0 ?
                <>
                    {summary.min.toLocaleString('sv-SE')} –{' '}
                    {summary.max.toLocaleString('sv-SE')} SEK
                  </> :

                <span className="text-gray-500">—</span>
                }
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400 flex items-center gap-1">
                <LeafIcon className="w-3 h-3" />
                Lowest CO₂ / traveler
              </div>
              <div className="font-semibold text-emerald-300">
                {summary.count > 0 ?
                <>{summary.lowestCo2.toLocaleString('sv-SE')} kg</> :

                <span className="text-gray-500">—</span>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}
