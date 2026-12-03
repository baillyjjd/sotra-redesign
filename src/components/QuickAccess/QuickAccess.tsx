import type { ComponentType, CSSProperties, SVGProps } from 'react'
import { QUICK_LINKS, type IconName } from '../../data/content'
import { useLinkAction } from '../../hooks/useToast'
import useReveal from '../../hooks/useReveal'
import ArrowLink from '../ui/ArrowLink'
import { IconBoat, IconClock, IconRoute, IconTicket } from '../icons'
import styles from './QuickAccess.module.css'

const ICONS: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  route: IconRoute,
  clock: IconClock,
  ticket: IconTicket,
  boat: IconBoat,
}

/** Accès rapides : quatre cartes d'action sous le héro. */
export default function QuickAccess() {
  const handleAction = useLinkAction()
  const revealRef = useReveal<HTMLElement>()

  return (
    <section
      ref={revealRef}
      className={styles.section}
      id="acces-rapides"
      aria-label="Accès rapides"
    >
      <div className="container">
        <ul className={styles.grid}>
          {QUICK_LINKS.map((link, index) => {
            const Icon = ICONS[link.icon]
            return (
              <li
                key={link.title}
                className={styles.card}
                data-reveal
                style={{ '--reveal-delay': `${index * 0.08}s` } as CSSProperties}
              >
                <div className={styles.cardHead}>
                  <span className={styles.iconBox}>
                    <Icon />
                  </span>
                  <h2 className={styles.cardTitle}>{link.title}</h2>
                </div>
                <ArrowLink onClick={() => handleAction(link.action)}>{link.linkLabel}</ArrowLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
