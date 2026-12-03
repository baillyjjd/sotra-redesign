import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import ToastStack, { type ToastItem } from './Toast'
import { ToastContext } from '../../hooks/toastContext'

/**
 * Fournit les notifications discrètes utilisées pour les rubriques
 * dont la page n'est pas encore construite.
 */
export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(1)

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string) => {
      const id = nextId.current++
      setToasts((current) => [...current, { id, message }])
      window.setTimeout(() => dismiss(id), 4200)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}
