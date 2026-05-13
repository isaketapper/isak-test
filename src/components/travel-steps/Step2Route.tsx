import React from 'react';
import {
  PlusIcon,
  Trash2Icon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  CheckIcon } from
'lucide-react';
import { TravelFormData } from '../AddTravelModal';
interface Step2RouteProps {
  formData: TravelFormData;
  updateFormData: (updates: Partial<TravelFormData>) => void;
}
export function Step2Route({ formData, updateFormData }: Step2RouteProps) {
  const addOrigin = () => {
    updateFormData({
      origins: [
      ...formData.origins,
      {
        city: '',
        travelers: 0
      }]

    });
  };
  const removeOrigin = (index: number) => {
    if (formData.origins.length > 1) {
      updateFormData({
        origins: formData.origins.filter((_, i) => i !== index)
      });
    }
  };
  const updateOrigin = (
  index: number,
  field: 'city' | 'travelers',
  value: string | number) =>
  {
    const newOrigins = [...formData.origins];
    newOrigins[index] = {
      ...newOrigins[index],
      [field]: value
    };
    updateFormData({
      origins: newOrigins
    });
  };
  const totalTravelers = formData.origins.reduce(
    (sum, o) => sum + (o.travelers || 0),
    0
  );
  const expectedTravelers = 11;
  const travelersMatch = totalTravelers === expectedTravelers;
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Departure location{formData.travelPattern === 'different' ? 's' : ''}
        </label>
        {formData.travelPattern === 'same' ?
        <div className="relative">
            <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
            type="text"
            value={formData.origins[0].city}
            onChange={(e) => updateOrigin(0, 'city', e.target.value)}
            placeholder="Enter city"
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
          
          </div> :

        <div className="space-y-3">
            {formData.origins.map((origin, index) =>
          <div key={index} className="flex items-center gap-3">
                <div className="flex-1 relative">
                  <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                type="text"
                value={origin.city}
                onChange={(e) =>
                updateOrigin(index, 'city', e.target.value)
                }
                placeholder="City"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
              
                </div>
                <input
              type="number"
              value={origin.travelers || ''}
              onChange={(e) =>
              updateOrigin(
                index,
                'travelers',
                parseInt(e.target.value) || 0
              )
              }
              placeholder="Travelers"
              min="1"
              className="w-32 px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
            
                {formData.origins.length > 1 &&
            <button
              onClick={() => removeOrigin(index)}
              className="p-2.5 text-gray-400 hover:text-red-600 transition-colors">
              
                    <Trash2Icon className="w-5 h-5" />
                  </button>
            }
              </div>
          )}
            <button
            onClick={addOrigin}
            className="flex items-center gap-2 text-[#5b3a96] hover:text-[#4a2e7a] font-medium transition-colors">
            
              <PlusIcon className="w-4 h-4" />
              Add origin
            </button>
            <div
            className={`flex items-center gap-2 text-sm font-medium ${travelersMatch ? 'text-green-600' : 'text-amber-600'}`}>
            
              {travelersMatch && <CheckIcon className="w-4 h-4" />}
              Total: {totalTravelers} / {expectedTravelers} travelers
            </div>
          </div>
        }
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Destination
        </label>
        <div className="relative">
          <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.destination}
            onChange={(e) =>
            updateFormData({
              destination: e.target.value
            })
            }
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
          
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Outbound date
          </label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={formData.outboundDate}
              onChange={(e) =>
              updateFormData({
                outboundDate: e.target.value
              })
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
            
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Arrive no later than
          </label>
          <div className="relative">
            <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="time"
              value={formData.outboundTime}
              onChange={(e) =>
              updateFormData({
                outboundTime: e.target.value
              })
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
            
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Return date
          </label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={formData.returnDate}
              onChange={(e) =>
              updateFormData({
                returnDate: e.target.value
              })
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
            
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Can depart at earliest
          </label>
          <div className="relative">
            <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="time"
              value={formData.returnTime}
              onChange={(e) =>
              updateFormData({
                returnTime: e.target.value
              })
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent" />
            
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() =>
          updateFormData({
            flexibleDates: !formData.flexibleDates
          })
          }
          className={`w-11 h-6 rounded-full transition-colors relative ${formData.flexibleDates ? 'bg-[#5b3a96]' : 'bg-gray-300'}`}>
          
          <div
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${formData.flexibleDates ? 'translate-x-5' : 'translate-x-0.5'}`} />
          
        </button>
        <span className="text-sm font-medium text-gray-700">
          Dates are flexible ±1 day
        </span>
      </div>
    </div>);

}