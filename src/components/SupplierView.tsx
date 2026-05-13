import React, { useState } from 'react';
import {
  ChevronUpIcon,
  MessageCircleIcon,
  FileTextIcon,
  DownloadIcon,
  Trash2Icon } from
'lucide-react';
import { TravelFormData } from './AddTravelModal';
import { TravelOfferSpecification } from './supplier/TravelOfferSpecification';

interface SupplierViewProps {
  request: TravelFormData | null;
}

const defaultMockRequest: TravelFormData = {
  transportModes: ['flight'],
  travelPattern: 'same',
  origins: [{ city: 'Stockholm', travelers: 11 }],
  destination: 'Gothenburg',
  outboundDate: '2026-05-31',
  outboundTime: '09:00',
  returnDate: '2026-05-31',
  returnTime: '19:00',
  flexibleDates: false,
  travelClass: 'economy',
  directOnly: true,
  baggageIncluded: true,
  preferredCarriers: [],
  refundable: false,
  costCenter: '',
  internalNote:
  'Please prioritize alternatives with low CO₂ and morning arrival before 10:30.',
  contactPerson: '',
  contactEmail: ''
};

export function SupplierView({ request }: SupplierViewProps) {
  const [showNotification, setShowNotification] = useState(true);
  const effectiveRequest = request ?? defaultMockRequest;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded"></div>
            <span className="text-xl font-semibold">EVENT LOGIC</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span>Help</span>
            <span>User group: BCD Travel</span>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-medium">
              BC
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium mb-4">
          Back to homepage
        </button>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded mb-3">
              Unanswered
            </span>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">test</h2>
            <div className="text-xs text-gray-500 space-y-0.5">
              <div>ID: 2806502</div>
              <div>Travel request</div>
              <div>31 May 2026</div>
              <div>
                {effectiveRequest.origins.reduce(
                  (s, o) => s + (o.travelers || 0),
                  0
                ) || 11}{' '}
                Travelers
              </div>
            </div>
          </div>

          <div className="col-span-2 bg-white rounded-lg shadow-sm p-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="text-sm font-semibold text-gray-900 mb-2">
                  Event Logic
                </div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-300 to-purple-500 flex items-center justify-center text-white text-2xl font-semibold">
                  SM
                </div>
                <div className="text-xs text-gray-700 mt-2 font-medium">
                  Svetlana Månsson
                </div>
              </div>
              <div className="flex-1 text-sm text-gray-700 leading-relaxed">
                <p className="mb-2">Hej!</p>
                <p className="mb-2">
                  Vi tar in offerter för ett event vi planerar, och tror att ni
                  kan vara rätt leverantör för oss.
                </p>
                <p className="mb-2">
                  Vi använder Event Logic för hela planeringsprocessen och för
                  att ha allting samlat på ett och samma ställe. Vi sköter
                  därför både upphandling, planering och delegationering i
                  samma tjänst.
                </p>
                <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                  Read more
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <button
            onClick={() => setShowNotification((s) => !s)}
            className="w-full flex items-center justify-between px-5 py-3 border-b border-gray-200">
            
            <span className="text-sm font-semibold text-gray-900">
              You have new notification
            </span>
            <ChevronUpIcon
              className={`w-4 h-4 text-gray-500 transition-transform ${showNotification ? '' : 'rotate-180'}`} />
            
          </button>
          {showNotification &&
          <div className="grid grid-cols-3 gap-0">
              <div className="col-span-2 p-5 border-r border-gray-200 relative">
                <div className="absolute top-0 left-5 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[14px] border-t-[#5b3a96]" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Information
                </h3>
                <p className="text-sm text-gray-700 mb-1">
                  This is a new quote request from{' '}
                  <strong>Svetlana Månsson</strong> from{' '}
                  <strong>Event Logic</strong>.
                </p>
                <p className="text-sm text-gray-700 mb-1">
                  <strong>Event Logic</strong> manages the invoice flow for
                  this booking.
                </p>
                <p className="text-sm text-gray-700">
                  On our{' '}
                  <a href="#" className="text-emerald-600 underline">
                    support page
                  </a>{' '}
                  you can find step-by-step instructions on how to fill out the
                  quote request.
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#7a4dbf] to-[#5b3a96] p-5 flex flex-col items-center justify-center text-center">
                <p className="text-white font-semibold mb-3">
                  Question to Event Logic?
                </p>
                <button className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full border border-white/30 transition-colors">
                  Contact us here
                </button>
              </div>
            </div>
          }
        </div>

        <div className="flex items-center gap-2 mb-0">
          <button className="px-5 py-2.5 bg-gray-800 text-white text-sm font-medium rounded-t-md">
            Offer
          </button>
          <button className="px-5 py-2.5 bg-gray-300 text-gray-700 text-sm font-medium rounded-t-md hover:bg-gray-400">
            All activities
          </button>
          <button className="px-5 py-2.5 bg-gray-300 text-gray-700 text-sm font-medium rounded-t-md hover:bg-gray-400 flex items-center gap-1.5">
            <MessageCircleIcon className="w-3.5 h-3.5" />
            Messages
          </button>
          <button className="ml-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded leading-tight text-left">
            Start a conversation with client directly
            <br />
            by sending them a message
          </button>
        </div>

        <div className="bg-white rounded-lg rounded-tl-none shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-900">
              1. Specification
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Select currency:</span>
              <select className="border border-gray-300 rounded px-2 py-1 text-sm">
                <option>SEK</option>
                <option>EUR</option>
                <option>USD</option>
              </select>
              <button className="p-1.5 text-gray-500 hover:text-gray-700">
                <FileTextIcon className="w-4 h-4" />
              </button>
              <button className="p-1.5 text-gray-500 hover:text-gray-700">
                <DownloadIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <TravelOfferSpecification request={effectiveRequest} />

          <div className="mt-6 pt-5 border-t border-gray-200 flex items-center justify-between">
            <button className="text-gray-500 hover:text-red-600 text-sm font-medium flex items-center gap-1.5">
              <Trash2Icon className="w-4 h-4" />
              Decline request
            </button>
            <button className="px-5 py-2 bg-[#5b3a96] hover:bg-[#4a2e7a] text-white text-sm font-medium rounded">
              Submit offer
            </button>
          </div>
        </div>
      </div>
    </div>);

}
