import React from 'react';
import { TravelFormData } from '../AddTravelModal';
interface Step4AdminProps {
  formData: TravelFormData;
  updateFormData: (updates: Partial<TravelFormData>) => void;
}
export function Step4Admin({ formData, updateFormData }: Step4AdminProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Internal note to travel agency
          <span className="text-gray-500 font-normal ml-1">(optional)</span>
        </label>
        <textarea
          value={formData.internalNote}
          onChange={(e) =>
          updateFormData({
            internalNote: e.target.value
          })
          }
          placeholder="Add any special requirements or notes for the travel agency..."
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#5b3a96] focus:border-transparent resize-none" />
        
      </div>
    </div>);

}
