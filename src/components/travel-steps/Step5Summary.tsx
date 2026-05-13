import React from 'react';
import { Edit2Icon } from 'lucide-react';
import { TravelFormData } from '../AddTravelModal';
interface Step5SummaryProps {
  formData: TravelFormData;
  jumpToStep: (step: number) => void;
}
export function Step5Summary({ formData, jumpToStep }: Step5SummaryProps) {
  const formatDate = (date: string) => {
    if (!date) return 'Not specified';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const formatTime = (time: string) => {
    if (!time) return 'Not specified';
    return time;
  };
  return (
    <div className="space-y-4">
      <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">
            Transport Type & Pattern
          </h3>
          <button
            onClick={() => jumpToStep(1)}
            className="flex items-center gap-1.5 text-[#5b3a96] hover:text-[#4a2e7a] text-sm font-medium transition-colors">
            
            <Edit2Icon className="w-4 h-4" />
            Edit
          </button>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-32">Transport modes:</span>
            <span className="text-gray-900 font-medium">
              {formData.transportModes.length > 0 ?
              formData.transportModes.
              map((m) => m === 'flight' ? 'Flight' : 'Train').
              join(', ') :
              'Not specified'}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Travel pattern:</span>
            <span className="text-gray-900 font-medium">
              {formData.travelPattern === 'same' ?
              'Everyone from same place' :
              'Different places'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Route & Timing</h3>
          <button
            onClick={() => jumpToStep(2)}
            className="flex items-center gap-1.5 text-[#5b3a96] hover:text-[#4a2e7a] text-sm font-medium transition-colors">
            
            <Edit2Icon className="w-4 h-4" />
            Edit
          </button>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-32">Departure:</span>
            <span className="text-gray-900 font-medium">
              {formData.travelPattern === 'same' ?
              formData.origins[0].city || 'Not specified' :
              formData.origins.
              map((o) => `${o.city} (${o.travelers} travelers)`).
              join(', ')}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Destination:</span>
            <span className="text-gray-900 font-medium">
              {formData.destination}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Outbound:</span>
            <span className="text-gray-900 font-medium">
              {formatDate(formData.outboundDate)}, arrive by{' '}
              {formatTime(formData.outboundTime)}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Return:</span>
            <span className="text-gray-900 font-medium">
              {formatDate(formData.returnDate)}, depart from{' '}
              {formatTime(formData.returnTime)}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Flexibility:</span>
            <span className="text-gray-900 font-medium">
              {formData.flexibleDates ? '±1 day' : 'Fixed dates'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Preferences & Policy</h3>
          <button
            onClick={() => jumpToStep(3)}
            className="flex items-center gap-1.5 text-[#5b3a96] hover:text-[#4a2e7a] text-sm font-medium transition-colors">
            
            <Edit2Icon className="w-4 h-4" />
            Edit
          </button>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-32">Class:</span>
            <span className="text-gray-900 font-medium capitalize">
              {formData.travelClass}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Direct route:</span>
            <span className="text-gray-900 font-medium">
              {formData.directOnly ? 'Required' : 'Not required'}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Baggage:</span>
            <span className="text-gray-900 font-medium">
              {formData.baggageIncluded ? 'Included' : 'Not included'}
            </span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-32">Refundable:</span>
            <span className="text-gray-900 font-medium">
              {formData.refundable ? 'Required' : 'Not required'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Administrative</h3>
          <button
            onClick={() => jumpToStep(4)}
            className="flex items-center gap-1.5 text-[#5b3a96] hover:text-[#4a2e7a] text-sm font-medium transition-colors">
            
            <Edit2Icon className="w-4 h-4" />
            Edit
          </button>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-32">Internal note:</span>
            <span className="text-gray-900 font-medium">
              {formData.internalNote || 'None'}
            </span>
          </div>
        </div>
      </div>
    </div>);

}