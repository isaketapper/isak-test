import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { Stepper } from './Stepper';
import { Step1Type } from './travel-steps/Step1Type';
import { Step2Route } from './travel-steps/Step2Route';
import { Step3Preferences } from './travel-steps/Step3Preferences';
import { Step4Admin } from './travel-steps/Step4Admin';
import { Step5Summary } from './travel-steps/Step5Summary';
export interface TravelFormData {
  transportModes: string[];
  travelPattern: 'same' | 'different';
  origins: {
    city: string;
    travelers: number;
  }[];
  destination: string;
  outboundDate: string;
  outboundTime: string;
  returnDate: string;
  returnTime: string;
  flexibleDates: boolean;
  travelClass: 'economy' | 'premium' | 'business';
  directOnly: boolean;
  baggageIncluded: boolean;
  preferredCarriers: string[];
  refundable: boolean;
  costCenter: string;
  internalNote: string;
  contactPerson: string;
  contactEmail: string;
}
interface AddTravelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: TravelFormData) => void;
}
const steps = [
{
  number: 1,
  label: 'Type & Pattern'
},
{
  number: 2,
  label: 'Route & Timing'
},
{
  number: 3,
  label: 'Preferences'
},
{
  number: 4,
  label: 'Administrative'
},
{
  number: 5,
  label: 'Summary'
}];

export function AddTravelModal({ isOpen, onClose, onSubmit }: AddTravelModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<TravelFormData>({
    transportModes: [],
    travelPattern: 'same',
    origins: [
    {
      city: '',
      travelers: 0
    }],

    destination: 'Gothenburg',
    outboundDate: '',
    outboundTime: '',
    returnDate: '',
    returnTime: '',
    flexibleDates: false,
    travelClass: 'economy',
    directOnly: false,
    baggageIncluded: true,
    preferredCarriers: [],
    refundable: false,
    costCenter: '',
    internalNote: '',
    contactPerson: 'John Doe',
    contactEmail: 'john.doe@company.com'
  });
  const updateFormData = (updates: Partial<TravelFormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...updates
    }));
  };
  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  const handleSubmit = () => {
    onSubmit?.(formData);
    onClose();
  };
  const jumpToStep = (step: number) => {
    setCurrentStep(step);
  };
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.transportModes.length > 0;
      case 2:
        if (formData.travelPattern === 'same') {
          return (
            formData.origins[0].city &&
            formData.destination &&
            formData.outboundDate &&
            formData.returnDate);

        } else {
          return (
            formData.origins.every((o) => o.city && o.travelers > 0) &&
            formData.destination &&
            formData.outboundDate &&
            formData.returnDate);

        }
      case 3:
      case 4:
        return true;
      default:
        return true;
    }
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        exit={{
          opacity: 0,
          scale: 0.95
        }}
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Add travel</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors">
            
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-gray-200">
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              transition={{
                duration: 0.2
              }}>
              
              {currentStep === 1 &&
              <Step1Type
                formData={formData}
                updateFormData={updateFormData} />

              }
              {currentStep === 2 &&
              <Step2Route
                formData={formData}
                updateFormData={updateFormData} />

              }
              {currentStep === 3 &&
              <Step3Preferences
                formData={formData}
                updateFormData={updateFormData} />

              }
              {currentStep === 4 &&
              <Step4Admin
                formData={formData}
                updateFormData={updateFormData} />

              }
              {currentStep === 5 &&
              <Step5Summary formData={formData} jumpToStep={jumpToStep} />
              }
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between rounded-b-lg">
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
            
            Cancel
          </button>
          <div className="flex items-center gap-3">
            {currentStep > 1 &&
            <button
              onClick={handleBack}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-colors">
              
                Back
              </button>
            }
            {currentStep < 5 ?
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="px-6 py-2 bg-[#5b3a96] text-white rounded-md font-medium hover:bg-[#4a2e7a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              
                Next
              </button> :

            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-[#5b3a96] text-white rounded-md font-medium hover:bg-[#4a2e7a] transition-colors">
              
                Send request to supplier
              </button>
            }
          </div>
        </div>
      </motion.div>
    </div>);

}