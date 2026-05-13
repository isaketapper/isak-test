import React from 'react';
import { PlaneIcon, LeafIcon, ClockIcon, Trash2Icon } from 'lucide-react';
import {
  OfferAlternative,
  CabinClass,
  FlightLeg,
  TicketFlexibility } from
'./types';

interface OfferAlternativeCardProps {
  alternative: OfferAlternative;
  travelers: number;
  index: number;
  onChange: (updates: Partial<OfferAlternative>) => void;
  onChangeLeg: (leg: 'outbound' | 'inbound', updates: Partial<FlightLeg>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const cabinClasses: CabinClass[] = ['Economy', 'Premium Economy', 'Business'];

const flexibilityOptions: { value: TicketFlexibility; label: string }[] = [
{ value: 'fully', label: 'Fully flexible' },
{ value: 'refundable', label: 'Refundable only' },
{ value: 'rebookable', label: 'Rebookable only' },
{ value: 'none', label: 'Non-flexible' }];


function computeDurationMinutes(dep: string, arr: string): number {
  if (!dep || !arr) return 0;
  const [dh, dm] = dep.split(':').map(Number);
  const [ah, am] = arr.split(':').map(Number);
  if ([dh, dm, ah, am].some((n) => Number.isNaN(n))) return 0;
  const depMin = dh * 60 + dm;
  let arrMin = ah * 60 + am;
  if (arrMin < depMin) arrMin += 24 * 60;
  return arrMin - depMin;
}

const formatDuration = (mins: number) => {
  if (mins <= 0) return '—';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

const formatValidity = (iso: string) => {
  if (!iso) return { label: '—', tone: 'gray' as const };
  const target = new Date(iso);
  if (Number.isNaN(target.getTime())) return { label: iso, tone: 'gray' as const };
  const diffMs = target.getTime() - Date.now();
  const hours = diffMs / 1000 / 60 / 60;
  const label = target.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
  if (hours < 0) return { label: `${label} (expired)`, tone: 'expired' as const };
  if (hours < 1) return { label, tone: 'red' as const };
  if (hours < 6) return { label, tone: 'orange' as const };
  return { label, tone: 'gray' as const };
};

const toneClasses: Record<string, string> = {
  gray: 'bg-gray-50 border-gray-200 text-gray-700',
  orange: 'bg-orange-50 border-orange-200 text-orange-700',
  red: 'bg-red-50 border-red-200 text-red-700',
  expired: 'bg-red-100 border-red-300 text-red-800'
};

const inputCls =
'w-full px-2 py-1.5 border border-gray-300 rounded text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent';

function FlightRow({
  label,
  leg,
  onChange
}: {
  label: string;
  leg: FlightLeg;
  onChange: (updates: Partial<FlightLeg>) => void;
}) {
  const duration = computeDurationMinutes(leg.departureTime, leg.arrivalTime);
  return (
    <tr className="border-t border-gray-100">
      <td className="px-3 py-2 whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
          <PlaneIcon className="w-3.5 h-3.5 text-gray-400" />
          {label}
        </div>
      </td>
      <td className="px-2 py-2">
        <input
          type="text"
          value={leg.fromAirport}
          onChange={(e) =>
          onChange({ fromAirport: e.target.value.toUpperCase().slice(0, 3) })
          }
          placeholder="ARN"
          maxLength={3}
          className={`${inputCls} font-mono text-center uppercase`} />
        
      </td>
      <td className="px-2 py-2">
        <input
          type="time"
          value={leg.departureTime}
          onChange={(e) => onChange({ departureTime: e.target.value })}
          className={`${inputCls} font-semibold`} />
        
      </td>
      <td className="px-2 py-2">
        <input
          type="time"
          value={leg.arrivalTime}
          onChange={(e) => onChange({ arrivalTime: e.target.value })}
          className={`${inputCls} font-semibold`} />
        
      </td>
      <td className="px-2 py-2">
        <input
          type="text"
          value={leg.toAirport}
          onChange={(e) =>
          onChange({ toAirport: e.target.value.toUpperCase().slice(0, 3) })
          }
          placeholder="GOT"
          maxLength={3}
          className={`${inputCls} font-mono text-center uppercase`} />
        
      </td>
      <td className="px-2 py-2">
        <select
          value={leg.stops}
          onChange={(e) => onChange({ stops: Number(e.target.value) })}
          className={inputCls}>
          
          <option value={0}>Direct</option>
          <option value={1}>1 stop</option>
          <option value={2}>2 stops</option>
        </select>
      </td>
      <td className="px-2 py-2 whitespace-nowrap">
        <span className="text-sm text-gray-600 font-medium">
          {formatDuration(duration)}
        </span>
      </td>
      <td className="px-2 py-2">
        <input
          type="text"
          value={leg.flightNumber}
          onChange={(e) => onChange({ flightNumber: e.target.value })}
          placeholder="SK418"
          className={`${inputCls} font-mono`} />
        
      </td>
    </tr>);

}

function FlightsTable({
  outbound,
  inbound,
  onChangeOutbound,
  onChangeInbound
}: {
  outbound: FlightLeg;
  inbound: FlightLeg;
  onChangeOutbound: (updates: Partial<FlightLeg>) => void;
  onChangeInbound: (updates: Partial<FlightLeg>) => void;
}) {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-1.5">
        <PlaneIcon className="w-3.5 h-3.5" />
        Flights
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50 text-[11px] uppercase tracking-wide text-gray-500">
              <th className="px-3 py-1.5 text-left font-medium w-24">Leg</th>
              <th className="px-2 py-1.5 text-left font-medium w-20">From</th>
              <th className="px-2 py-1.5 text-left font-medium w-28">Departure</th>
              <th className="px-2 py-1.5 text-left font-medium w-28">Arrival</th>
              <th className="px-2 py-1.5 text-left font-medium w-20">To</th>
              <th className="px-2 py-1.5 text-left font-medium w-28">Stops</th>
              <th className="px-2 py-1.5 text-left font-medium w-20">Duration</th>
              <th className="px-2 py-1.5 text-left font-medium w-24">Flight #</th>
            </tr>
          </thead>
          <tbody>
            <FlightRow
              label="Outbound"
              leg={outbound}
              onChange={onChangeOutbound} />
            
            <FlightRow
              label="Return"
              leg={inbound}
              onChange={onChangeInbound} />
            
          </tbody>
        </table>
      </div>
    </div>);

}

function BaggageToggle({
  on,
  onChange
}: {
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className={`flex items-center justify-between w-full px-3 py-2 rounded-md border transition-colors ${
      on ?
      'border-[#5b3a96] bg-[#f3eefb] text-[#5b3a96]' :
      'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}`
      }>
      
      <span className="text-xs font-medium">Baggage included</span>
      <span
        className={`relative inline-block w-10 h-5 rounded-full flex-shrink-0 transition-colors ${
        on ? 'bg-[#5b3a96]' : 'bg-gray-300'}`
        }>
        
        <span
          className={`absolute top-0.5 left-0.5 inline-block w-4 h-4 bg-white rounded-full shadow transition-transform ${
          on ? 'translate-x-5' : 'translate-x-0'}`
          } />
        
      </span>
    </button>);

}

export function OfferAlternativeCard({
  alternative,
  travelers,
  index,
  onChange,
  onChangeLeg,
  onRemove,
  canRemove
}: OfferAlternativeCardProps) {
  const validity = formatValidity(alternative.validUntil);
  const totalPerTraveler = alternative.pricePerTraveler + alternative.fees;
  const groupTotal = totalPerTraveler * travelers;
  const totalCo2 = alternative.co2PerTravelerKg * travelers;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50 border-gray-200">
        
        <div className="flex items-center gap-3 flex-wrap">
          <div className="text-xs font-semibold text-gray-500 whitespace-nowrap bg-white border border-gray-200 rounded px-2 py-0.5">
            Option {index + 1}
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wide text-gray-500 mb-0.5">
              Carrier
            </label>
            <input
              type="text"
              value={alternative.carrier}
              onChange={(e) => onChange({ carrier: e.target.value })}
              placeholder="e.g. SAS"
              className="px-2 py-1 border border-gray-300 rounded text-sm font-semibold text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent w-28" />
            
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wide text-gray-500 mb-0.5">
              Cabin
            </label>
            <select
              value={alternative.cabinClass}
              onChange={(e) =>
              onChange({ cabinClass: e.target.value as CabinClass })
              }
              className="px-2 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent">
              
              {cabinClasses.map((c) =>
              <option key={c} value={c}>
                  {c}
                </option>
              )}
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wide text-gray-500 mb-0.5">
              Ticket type
            </label>
            <input
              type="text"
              value={alternative.ticketType}
              onChange={(e) => onChange({ ticketType: e.target.value })}
              placeholder="e.g. Flex"
              className="px-2 py-1 border border-gray-300 rounded text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent w-36" />
            
          </div>
        </div>
        {canRemove &&
        <button
          type="button"
          onClick={onRemove}
          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
          
            <Trash2Icon className="w-4 h-4" />
          </button>
        }
      </div>

      <div className={`px-4 py-2.5 border-b border-gray-200 flex items-center gap-3 flex-wrap ${toneClasses[validity.tone]}`}>
        <div className="flex items-center gap-1.5">
          <ClockIcon className="w-3.5 h-3.5" />
          <label className="text-xs font-medium">Valid until</label>
        </div>
        <input
          type="datetime-local"
          value={alternative.validUntil}
          onChange={(e) => onChange({ validUntil: e.target.value })}
          className="px-2 py-1 border border-gray-300 rounded text-xs bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
        
        <span className="text-xs font-semibold ml-auto">{validity.label}</span>
      </div>

      <div className="p-4">
        <FlightsTable
          outbound={alternative.outbound}
          inbound={alternative.inbound}
          onChangeOutbound={(u) => onChangeLeg('outbound', u)}
          onChangeInbound={(u) => onChangeLeg('inbound', u)} />
        
      </div>

      <div className="px-4 pb-4 grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Flexibility</label>
          <select
            value={alternative.flexibility}
            onChange={(e) =>
            onChange({ flexibility: e.target.value as TicketFlexibility })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5b3a96]">
            
            {flexibilityOptions.map((o) =>
            <option key={o.value} value={o.value}>
                {o.label}
              </option>
            )}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Baggage</label>
          <BaggageToggle
            on={alternative.baggageIncluded}
            onChange={(v) => onChange({ baggageIncluded: v })} />
          
        </div>
      </div>

      <div className="px-4 pb-4 grid grid-cols-[1fr_280px] gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Price / traveler
            </label>
            <div className="relative">
              <input
                type="number"
                value={alternative.pricePerTraveler}
                onChange={(e) =>
                onChange({ pricePerTraveler: Number(e.target.value) })
                }
                className="w-full px-2 py-1.5 pr-10 border border-gray-300 rounded text-right text-sm focus:outline-none focus:ring-2 focus:ring-[#5b3a96]" />
              
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                SEK
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Fees{' '}
              <span className="text-gray-400 font-normal">
                (service + booking)
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={alternative.fees}
                onChange={(e) => onChange({ fees: Number(e.target.value) })}
                className="w-full px-2 py-1.5 pr-10 border border-gray-300 rounded text-right text-sm focus:outline-none focus:ring-2 focus:ring-[#5b3a96]" />
              
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                SEK
              </span>
            </div>
          </div>
          <div className="col-span-2 grid grid-cols-2 gap-3 pt-2 border-t border-dashed border-gray-200">
            <div>
              <div className="text-xs text-gray-500">Total / traveler</div>
              <div className="text-sm font-semibold text-gray-900">
                {totalPerTraveler.toLocaleString('sv-SE')} SEK
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500">
                Group total · {travelers} pax
              </div>
              <div className="text-base font-bold text-[#5b3a96]">
                {groupTotal.toLocaleString('sv-SE')} SEK
              </div>
            </div>
          </div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-md p-3 flex flex-col">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 mb-2">
            <LeafIcon className="w-3.5 h-3.5" />
            CO₂ emissions
          </div>
          <label className="block text-xs text-emerald-700/80 mb-1">
            Per traveler (kg)
          </label>
          <div className="relative mb-2">
            <input
              type="number"
              value={alternative.co2PerTravelerKg}
              onChange={(e) =>
              onChange({ co2PerTravelerKg: Number(e.target.value) })
              }
              className="w-full px-2 py-1.5 pr-10 border border-emerald-300 rounded text-right text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-emerald-500">
              kg
            </span>
          </div>
          <div className="mt-auto text-xs text-emerald-800">
            Group total:{' '}
            <span className="font-semibold">
              {totalCo2.toLocaleString('sv-SE')} kg CO₂
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <label className="block text-xs text-gray-500 mb-1">
          Terms / notes to client
        </label>
        <textarea
          value={alternative.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          rows={2}
          placeholder="e.g. Price valid only for full group booking. Hand luggage 8kg incl."
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#5b3a96]" />
        
      </div>
    </div>);

}
