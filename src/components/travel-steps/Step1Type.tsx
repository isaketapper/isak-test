import React from 'react';
import { PlaneIcon, TrainIcon } from 'lucide-react';
import { TravelFormData } from '../AddTravelModal';
interface Step1TypeProps {
  formData: TravelFormData;
  updateFormData: (updates: Partial<TravelFormData>) => void;
}
export function Step1Type({ formData, updateFormData }: Step1TypeProps) {
  const toggleTransportMode = (mode: string) => {
    const modes = formData.transportModes.includes(mode) ?
    formData.transportModes.filter((m) => m !== mode) :
    [...formData.transportModes, mode];
    updateFormData({
      transportModes: modes
    });
  };
  const transportOptions = [
  {
    id: 'flight',
    label: 'Flight',
    icon: PlaneIcon
  },
  {
    id: 'train',
    label: 'Train',
    icon: TrainIcon
  }];

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">
          What mode of transport?
        </label>
        <div className="grid grid-cols-2 gap-3">
          {transportOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = formData.transportModes.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => toggleTransportMode(option.id)}
                className={`p-4 rounded-lg border-2 transition-all ${isSelected ? 'border-[#5b3a96] bg-[#f3eefb]' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                
                <Icon
                  className={`w-6 h-6 mx-auto mb-2 ${isSelected ? 'text-[#5b3a96]' : 'text-gray-600'}`} />
                
                <div
                  className={`text-sm font-medium ${isSelected ? 'text-[#5b3a96]' : 'text-gray-700'}`}>
                  
                  {option.label}
                </div>
              </button>);

          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">
          Travel pattern
        </label>
        <div className="space-y-3">
          <button
            onClick={() =>
            updateFormData({
              travelPattern: 'same'
            })
            }
            className={`w-full p-4 rounded-lg border-2 text-left transition-all ${formData.travelPattern === 'same' ? 'border-[#5b3a96] bg-[#f3eefb]' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
            
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${formData.travelPattern === 'same' ? 'border-[#5b3a96]' : 'border-gray-300'}`}>
                
                {formData.travelPattern === 'same' &&
                <div className="w-3 h-3 rounded-full bg-[#5b3a96]" />
                }
              </div>
              <span
                className={`font-medium ${formData.travelPattern === 'same' ? 'text-[#5b3a96]' : 'text-gray-700'}`}>
                
                Everyone travels from the same place
              </span>
            </div>
          </button>

          <button
            onClick={() =>
            updateFormData({
              travelPattern: 'different'
            })
            }
            className={`w-full p-4 rounded-lg border-2 text-left transition-all ${formData.travelPattern === 'different' ? 'border-[#5b3a96] bg-[#f3eefb]' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
            
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${formData.travelPattern === 'different' ? 'border-[#5b3a96]' : 'border-gray-300'}`}>
                
                {formData.travelPattern === 'different' &&
                <div className="w-3 h-3 rounded-full bg-[#5b3a96]" />
                }
              </div>
              <span
                className={`font-medium ${formData.travelPattern === 'different' ? 'text-[#5b3a96]' : 'text-gray-700'}`}>
                
                Travelers come from different places
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>);

}