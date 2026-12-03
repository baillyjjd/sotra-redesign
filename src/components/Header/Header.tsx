import { useEffect, useState } from 'react'
import { CLIENT_SPACE, NAV_LINKS, type SiteLink } from '../../data/content'
import { useLinkAction } from '../../hooks/useToast'
import Logo from '../Logo/Logo'
import Button from '../ui/Button'
import { IconBurger, IconClose } from '../icons'
import styles from './Header.module.css'

/** Barre de navigation collante : nav desktop, menu burger mobile, bouton Espace client. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const handleAction = useLinkAction()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fermeture du menu mobile : touche Échap ou passage en desktop
  useEffect(() => {
    if (!menuOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 1160px)')
    const onMediaChange = () => {
      if (media.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    media.addEventListener('change', onMediaChange)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      media.removeEventListener('change', onMediaChange)
    }
  }, [menuOpen])

  const handleNavClick = (link: SiteLink) => {
    setMenuOpen(false)
    handleAction(link.action)
  }

  return (
    <header className={scrolled ? `${styles.header} ${styles.scrolled}` : styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Navigation principale">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.action.kind === 'anchor' ? (
                  <a
                    href={`#${link.action.target}`}
                    className={link.active ? styles.active : undefined}
                    aria-current={link.active ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      handleNavClick(link)
                    }}
                  >
                    {link.label}
                  </a>
                ) : (
                  /* Rubrique sans page dédiée : action (notification), pas une fausse navigation */
                  <button type="button" onClick={() => handleNavClick(link)}>
                    {link.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <span className={styles.headerCta}>
            <Button onClick={() => handleAction(CLIENT_SPACE)}>Espace client</Button>
          </span>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <IconClose /> : <IconBurger />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={menuOpen ? `${styles.mobileMenu} ${styles.open}` : styles.mobileMenu}
        inert={!menuOpen}
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              {link.action.kind === 'anchor' ? (
                <a
                  href={`#${link.action.target}`}
                  onClick={(event) => {
                    event.preventDefault()
                    handleNavClick(link)
                  }}
                >
                  {link.label}
                </a>
              ) : (
                <button type="button" onClick={() => handleNavClick(link)}>
                  {link.label}
                </button>
              )}
            </li>
          ))}
        </ul>
        <Button
          className={styles.mobileCta}
          onClick={() => {
            setMenuOpen(false)
            handleAction(CLIENT_SPACE)
          }}
        >
          Espace client
        </Button>
      </div>
    </header>
  )
}
