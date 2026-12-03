import { IconCheck } from '../icons'
import styles from './Toast.module.css'

export interface ToastItem {
  id: number
  message: string
}

interface ToastStackProps {
  toasts: ToastItem[]
  onDismiss: (id: number) => void
}

/** Pile de notifications affichée en bas à droite de l'écran. */
export default function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  return (
    <div className={styles.region} aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={styles.toast} role="status">
          <span className={styles.icon}>
            <IconCheck />
          </span>
          <p className={styles.message}>{toast.message}</p>
          <button
            type="button"
            className={styles.close}
            onClick={() => onDismiss(toast.id)}
            aria-label="Fermer la notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
