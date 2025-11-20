import React from 'react'
import { CheckCircle } from 'lucide-react'

interface Step {
  title: string
  description?: string
}

interface StepIndicatorProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export default function StepIndicator({ steps, currentStep, className = '' }: StepIndicatorProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-israeli-blue to-blue-400 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep
          const isPending = stepNumber > currentStep

          return (
            <div key={index} className="flex flex-col items-center relative">
              {/* Circle */}
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  font-black text-sm transition-all duration-300
                  ${isCompleted ? 'bg-gradient-to-br from-green-500 to-green-600 text-white' : ''}
                  ${isCurrent ? 'bg-gradient-to-br from-israeli-blue to-blue-500 text-white ring-4 ring-blue-200 scale-110' : ''}
                  ${isPending ? 'bg-gray-200 text-gray-500' : ''}
                `}
              >
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  stepNumber
                )}
              </div>

              {/* Label */}
              <div className="mt-2 text-center max-w-[100px]">
                <div
                  className={`
                    text-xs font-bold
                    ${isCurrent ? 'text-israeli-blue' : ''}
                    ${isCompleted ? 'text-green-600' : ''}
                    ${isPending ? 'text-gray-400' : ''}
                  `}
                >
                  {step.title}
                </div>
                {step.description && isCurrent && (
                  <div className="text-xs text-gray-500 mt-1">
                    {step.description}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

