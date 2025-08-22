"use client"

import { useEffect, useState } from 'react'

interface HydrationSuppressorProps {
  children: React.ReactNode
}

export function HydrationSuppressor({ children }: HydrationSuppressorProps) {
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
    
    // Suppress hydration warnings caused by browser extensions
    const originalError = console.error
    console.error = (...args) => {
      const message = args[0]
      if (
        typeof message === 'string' &&
        (message.includes('hydration') || 
         message.includes('cz-shortcut-listen') ||
         message.includes('server rendered HTML'))
      ) {
        return
      }
      originalError.apply(console, args)
    }

    return () => {
      console.error = originalError
    }
  }, [])

  if (!isHydrated) {
    return (
      <div style={{ visibility: 'hidden' }}>
        {children}
      </div>
    )
  }

  return <>{children}</>
} 