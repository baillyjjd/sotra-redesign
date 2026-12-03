import type { ReactNode } from 'react'
import { IconArrowRight } from '../icons'
import styles from './ArrowLink.module.css'

interface ArrowLinkProps {
  onClick?: () => void
  children: ReactNode
  className?: string
}

/** Lien d'action vert avec flèche, utilisé dans les cartes. */
export default function ArrowLink({ onClick, children, className }: ArrowLinkProps) {
  return (
    <button
      type="button"
      className={className ? `${styles.link} ${className}` : styles.link}
      onClick={onClick}
    >
      {children}
      <IconArrowRight className={styles.arrow} />
    </button>
  )
}
