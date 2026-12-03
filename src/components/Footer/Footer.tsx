import { NAV_LINKS } from '../../data/content'
import { useLinkAction } from '../../hooks/useToast'
import Logo from '../Logo/Logo'
import styles from './Footer.module.css'

// Calculé une seule fois au chargement du module (fonction impure hors du rendu)
const CURRENT_YEAR = new Date().getFullYear()

/** Pied de page sobre — aucune information opérationnelle n'y est affichée. */
export default function Footer() {
  const handleAction = useLinkAction()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>Votre mobilité au quotidien.</p>
        </div>
        <nav aria-label="Pied de page">
          <ul className={styles.links}>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.action.kind === 'anchor' ? (
                  <a
                    href={`#${link.action.target}`}
                    onClick={(event) => {
                      event.preventDefault()
                      handleAction(link.action)
                    }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <button type="button" onClick={() => handleAction(link.action)}>
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`container ${styles.legal}`}>
        <p>© {CURRENT_YEAR} SOTRA — Société des Transports Abidjanais</p>
        <p>Maquette de refonte à but de démonstration.</p>
      </div>
    </footer>
  )
}
