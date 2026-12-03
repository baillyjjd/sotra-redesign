import type { ReactNode } from 'react'
import { IconArrowRight } from '../icons'
import styles from './Button.module.css'

interface ButtonProps {
  variant?: 'primary' | 'secondary'
  arrow?: boolean
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
}

/**
 * Bouton réutilisable (primaire vert / secondaire blanc).
 * Rend un lien si `href` est fourni, sinon un bouton natif.
 */
export default function Button({
  variant = 'primary',
  arrow = false,
  href,
  onClick,
  children,
  className,
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  const content = (
    <>
      {children}
      {arrow && <IconArrowRight className={styles.arrow} />}
    </>
  )

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        onClick={(event) => {
          event.preventDefault()
          onClick?.()
        }}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  )
}
