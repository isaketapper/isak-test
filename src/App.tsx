import React, { useState } from 'react';
import { UsersIcon, MapPinIcon, CalendarIcon } from 'lucide-react';
import { AddTravelModal, TravelFormData } from './components/AddTravelModal';
import { SupplierView } from './components/SupplierView';
export function App() {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [view, setView] = useState<'customer' | 'supplier'>('customer');
  const [submittedRequest, setSubmittedRequest] = useState<TravelFormData | null>(null);

  const viewToggle = (
    <div className="fixed top-3 right-1/2 translate-x-1/2 z-[60] bg-white shadow-lg rounded-full p-1 flex items-center gap-1 border border-gray-200">
      <button
        onClick={() => setView('customer')}
        className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
        view === 'customer' ?
        'bg-[#5b3a96] text-white' :
        'text-gray-600 hover:text-gray-900'}`
        }>
        
        Customer view
      </button>
      <button
        onClick={() => setView('supplier')}
        className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
        view === 'supplier' ?
        'bg-[#5b3a96] text-white' :
        'text-gray-600 hover:text-gray-900'}`
        }>
        
        Supplier view
      </button>
    </div>);


  if (view === 'supplier') {
    return (
      <>
        {viewToggle}
        <SupplierView request={submittedRequest} />
      </>);

  }

  return (
    <div className="min-h-screen bg-gray-100">
      {viewToggle}
      <div className="bg-purple-curtain">
      <header className="text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded"></div>
              <span className="text-xl font-semibold">EVENT LOGIC</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Help</span>
            <span className="text-sm">User group: Event Logic</span>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-medium">
              IT
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-8">
        <button className="text-white/80 hover:text-white mb-6 flex items-center gap-2">
          ← Back to homepage
        </button>

        <h1 className="text-4xl font-light text-white mb-8">test</h1>

        <div className="flex gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-white">
            <div className="flex items-center gap-3">
              <UsersIcon className="w-6 h-6" />
              <div>
                <div className="text-xs text-white/70">Participants:</div>
                <div className="font-semibold">11 people</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-white">
            <div className="flex items-center gap-3">
              <MapPinIcon className="w-6 h-6" />
              <div>
                <div className="text-xs text-white/70">Event Location:</div>
                <div className="font-semibold">-</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-white">
            <div className="flex items-center gap-3">
              <CalendarIcon className="w-6 h-6" />
              <div>
                <div className="text-xs text-white/70">Event Date:</div>
                <div className="font-semibold">31 May 2026</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="bg-gray-900 text-white">
        <div className="flex items-center gap-8 px-6">
          <button className="px-4 py-3 border-b-2 border-white font-medium">
            Content
          </button>
          <button className="px-4 py-3 text-gray-400 hover:text-white">
            Decision basis
          </button>
          <button className="px-4 py-3 text-gray-400 hover:text-white">
            Participants
          </button>
          <button className="px-4 py-3 text-gray-400 hover:text-white">
            Messages
          </button>
          <button className="px-4 py-3 text-gray-400 hover:text-white">
            All activities
          </button>
          <button className="px-4 py-3 text-gray-400 hover:text-white">
            More
          </button>
        </div>
      </div>

      <div className="px-6 py-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Schedule</h2>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded p-4">
              <div className="font-medium mb-2">Day 1 - 31 May</div>
              <div className="space-y-2">
                <div className="bg-blue-100 border-l-4 border-blue-500 p-3 rounded">
                  <div className="text-sm font-medium">09:00 - 17:00</div>
                  <div className="text-sm text-gray-700">Conference Room</div>
                </div>
                <div className="bg-blue-100 border-l-4 border-blue-500 p-3 rounded">
                  <div className="text-sm font-medium">10:00 - 10:30</div>
                  <div className="text-sm text-gray-700">Coffee break</div>
                </div>
                <div className="bg-blue-100 border-l-4 border-blue-500 p-3 rounded">
                  <div className="text-sm font-medium">12:00 - 13:00</div>
                  <div className="text-sm text-gray-700">Lunch</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Event Content</h2>
          <div className="space-y-3">
            <div className="bg-gray-800 text-white rounded-lg p-4">
              <div className="font-medium">Conference room</div>
              <div className="text-sm text-gray-300">4 parts</div>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-gray-600 hover:text-gray-900 font-medium">
                
                ✈️ Book travel
              </button>
            </div>
          </div>
        </div>
      </div>

      <AddTravelModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={setSubmittedRequest} />
      
    </div>);

}