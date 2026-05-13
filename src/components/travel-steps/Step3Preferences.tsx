import React from 'react';
import { TravelFormData } from '../AddTravelModal';
interface Step3PreferencesProps {
  formData: TravelFormData;
  updateFormData: (updates: Partial<TravelFormData>) => void;
}
export function Step3Preferences({
  formData,
  updateFormData
}: Step3PreferencesProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Class
        </label>
        <select
          value={formData.travelClass}
          onChange={(e) =>
          updateFormData({
            travelClass: e.target.value as TravelFormData['travelClass']
          })
          }
          className="w-full px-4 py-2.5 border border-gray-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent">
          
          <option value="economy">Economy</option>
          <option value="premium">Premium Economy</option>
          <option value="business">Business</option>
        </select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Direct route only
          </span>
          <button
            onClick={() =>
            updateFormData({
              directOnly: !formData.directOnly
            })
            }
            className={`w-11 h-6 rounded-full transition-colors relative ${formData.directOnly ? 'bg-[#5b3a96]' : 'bg-gray-300'}`}>
            
            <div
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${formData.directOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
            
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Baggage included
          </span>
          <button
            onClick={() =>
            updateFormData({
              baggageIncluded: !formData.baggageIncluded
            })
            }
            className={`w-11 h-6 rounded-full transition-colors relative ${formData.baggageIncluded ? 'bg-[#5b3a96]' : 'bg-gray-300'}`}>
            
            <div
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${formData.baggageIncluded ? 'translate-x-5' : 'translate-x-0.5'}`} />
            
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">
          Refundable / rebookable ticket required
        </span>
        <button
          onClick={() =>
          updateFormData({
            refundable: !formData.refundable
          })
          }
          className={`w-11 h-6 rounded-full transition-colors relative ${formData.refundable ? 'bg-[#5b3a96]' : 'bg-gray-300'}`}>
          
          <div
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${formData.refundable ? 'translate-x-5' : 'translate-x-0.5'}`} />
          
        </button>
      </div>
    </div>);

}
