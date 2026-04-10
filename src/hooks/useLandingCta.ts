import { useCallback, useMemo } from 'react'

export type LandingCtaHandlers = {
  onStartTrial: () => void
  onBookDemo: () => void
  onContactExpert: () => void
}

/**
 * Handlers centrais para CTAs. Substituir por navegação, modal de demo ou chamadas de API.
 */
export function useLandingCta(): LandingCtaHandlers {
  const onStartTrial = useCallback(() => {
    // Integração futura: signup, Stripe, redirect, etc.
    void Promise.resolve()
  }, [])

  const onBookDemo = useCallback(() => {
    void Promise.resolve()
  }, [])

  const onContactExpert = useCallback(() => {
    void Promise.resolve()
  }, [])

  return useMemo(
    () => ({ onStartTrial, onBookDemo, onContactExpert }),
    [onStartTrial, onBookDemo, onContactExpert],
  )
}
