export interface FlightLeg {
  fromAirport: string;
  toAirport: string;
  departureTime: string;
  arrivalTime: string;
  stops: number;
  flightNumber: string;
}

export type CabinClass = 'Economy' | 'Premium Economy' | 'Business';

export type TicketFlexibility =
'fully' |
'refundable' |
'rebookable' |
'none';

export interface OfferAlternative {
  id: string;
  carrier: string;
  cabinClass: CabinClass;
  ticketType: string;
  flexibility: TicketFlexibility;
  baggageIncluded: boolean;
  outbound: FlightLeg;
  inbound: FlightLeg;
  pricePerTraveler: number;
  fees: number;
  co2PerTravelerKg: number;
  validUntil: string;
  notes: string;
}

export interface OriginOfferGroup {
  key: string;
  originCity: string;
  travelers: number;
  alternatives: OfferAlternative[];
}
