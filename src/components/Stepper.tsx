import React from 'react';
import { CheckIcon } from 'lucide-react';
interface Step {
  number: number;
  label: string;
}
interface StepperProps {
  steps: Step[];
  currentStep: number;
}
export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) =>
      <div key={step.number} className="flex items-center flex-1">
          <div className="flex flex-col items-center flex-1">
            <div className="flex items-center w-full">
              <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${step.number < currentStep ? 'bg-[#5b3a96] text-white' : step.number === currentStep ? 'bg-[#5b3a96] text-white' : 'bg-gray-200 text-gray-500'}`}>
              
                {step.number < currentStep ?
              <CheckIcon className="w-4 h-4" /> :

              step.number
              }
              </div>
              {index < steps.length - 1 &&
            <div
              className={`flex-1 h-0.5 mx-2 transition-colors ${step.number < currentStep ? 'bg-[#5b3a96]' : 'bg-gray-200'}`} />

            }
            </div>
            <div
            className={`mt-2 text-xs font-medium transition-colors ${step.number === currentStep ? 'text-[#5b3a96]' : step.number < currentStep ? 'text-gray-700' : 'text-gray-400'}`}>
            
              {step.label}
            </div>
          </div>
        </div>
      )}
    </div>);

}