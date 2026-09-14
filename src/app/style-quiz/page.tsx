'use client'

import { useState } from 'react'
import { submitStyleQuiz } from './actions'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const questions = [
  {
    id: 'style',
    question: "What describes your everyday style?",
    options: ['Streetwear', 'Minimal', 'Y2K', 'Old Money', 'Casual']
  },
  {
    id: 'colors',
    question: "What colors do you usually reach for?",
    options: ['Neutrals', 'Pastels', 'Brights', 'Dark/Monochrome']
  },
  {
    id: 'weekend',
    question: "What would you wear on a weekend?",
    options: ['Relaxed', 'Party', 'Active', 'Smart Casual']
  },
  {
    id: 'budget',
    question: "What's your typical fashion budget?",
    options: ['Under ₹2000', '₹2000 - ₹5000', '₹5000+']
  }
]

export default function StyleQuizPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSelect = (answer: string) => {
    setAnswers({ ...answers, [questions[currentStep].id]: answer })
  }

  const [error, setError] = useState<string | null>(null)

  const handleNext = async () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
      setError(null)
    } else {
      setIsSubmitting(true)
      setError(null)
      const result = await submitStyleQuiz(answers)
      if (result?.error) {
        setError(result.error)
      }
      setIsSubmitting(false)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentQuestion = questions[currentStep]
  const hasAnswer = !!answers[currentQuestion.id]

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background)] px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl text-center">
        <h1 className="font-heading text-xl tracking-widest text-[var(--color-foreground-muted)] mb-8 uppercase">
          Style Profile {currentStep + 1} / {questions.length}
        </h1>
        
        <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl mb-12 leading-tight">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className={`p-6 text-lg font-medium border-2 rounded-xl transition-all ${
                answers[currentQuestion.id] === option
                  ? 'border-[var(--color-foreground)] bg-[var(--color-foreground)] text-[var(--color-background)]'
                  : 'border-[var(--color-border)] hover:border-[var(--color-foreground)] bg-[var(--color-surface)]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center max-w-md mx-auto space-y-4">
          {error && (
            <div className="p-3 w-full bg-red-50 text-red-600 rounded-lg text-sm text-center border border-red-100">
              {error}
            </div>
          )}
          <div className="flex justify-between items-center w-full">
            <button
              onClick={handleBack}
              disabled={currentStep === 0 || isSubmitting}
              className="flex items-center text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)] disabled:opacity-0 transition-colors p-2"
            >
              <ArrowLeft className="mr-2 h-5 w-5" /> Back
            </button>
            
            <button
              onClick={handleNext}
              disabled={!hasAnswer || isSubmitting}
              className="flex items-center px-8 py-4 bg-[var(--color-foreground)] text-[var(--color-background)] rounded-full font-medium hover:bg-[var(--color-foreground-muted)] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : currentStep === questions.length - 1 ? 'Finish' : 'Next'}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
