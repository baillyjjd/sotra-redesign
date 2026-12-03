import styles from './Logo.module.css'

interface LogoProps {
  href?: string
}

/** Emblème SOTRA + wordmark. Clic = retour en haut de page. */
export default function Logo({ href = '#accueil' }: LogoProps) {
  return (
    <a
      className={styles.logo}
      href={href}
      aria-label="SOTRA — retour à l'accueil"
      onClick={(event) => {
        event.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <svg className={styles.emblem} viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="12.5" fill="#009A4D" />
        <path
          d="M15 17a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v11.5a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4Z"
          fill="#ffffff"
        />
        <rect x="17.6" y="15.4" width="12.8" height="7.2" rx="2" fill="#173529" />
        <rect x="17.6" y="25" width="4.4" height="2.6" rx="1.3" fill="#173529" />
        <rect x="26" y="25" width="4.4" height="2.6" rx="1.3" fill="#173529" />
      </svg>
      <span className={styles.wordmark}>SOTRA</span>
    </a>
  )
}
