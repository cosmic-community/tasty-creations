'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-ivory px-6">
      <div className="text-center max-w-md">
        <h1 className="font-display text-3xl text-charcoal mb-4">Something went wrong</h1>
        <p className="font-body text-taupe mb-8 leading-relaxed">
          We&apos;re sorry, an unexpected error occurred while preparing this page.
        </p>
        <button
          onClick={reset}
          className="inline-block bg-gold hover:bg-gold-light text-charcoal font-body font-medium tracking-wide px-8 py-3 transition-colors duration-300"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}