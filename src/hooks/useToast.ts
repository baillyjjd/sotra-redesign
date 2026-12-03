import { useCallback, useContext } from 'react'
import { ToastContext } from './toastContext'
import type { LinkAction } from '../data/content'

/** Accède au système de notifications fourni par <ToastProvider>. */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast doit être utilisé à l’intérieur de <ToastProvider>')
  }
  return context
}

/**
 * Convertit une action de lien (voir data/content) en comportement concret :
 * défilement fluide vers une section, ou notification « bientôt disponible ».
 */
export function useLinkAction() {
  const { showToast } = useToast()

  return useCallback(
    (action: LinkAction) => {
      if (action.kind === 'anchor') {
        document
          .getElementById(action.target)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        showToast(action.message)
      }
    },
    [showToast],
  )
}
