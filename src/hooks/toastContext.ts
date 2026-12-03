import { createContext } from 'react'

export interface ToastContextValue {
  showToast: (message: string) => void
}

/** Contexte partagé entre le ToastProvider (composant) et les hooks consommateurs. */
export const ToastContext = createContext<ToastContextValue | null>(null)
