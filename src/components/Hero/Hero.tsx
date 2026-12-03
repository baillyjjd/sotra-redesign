import type { CSSProperties } from 'react'
import { HERO, STEPS_TITLE, TRAVEL_STEPS } from '../../data/content'
import { useLinkAction } from '../../hooks/useToast'
import useReveal from '../../hooks/useReveal'
import Button from '../ui/Button'
import bus1400 from '../../assets/bus-sotra.webp'
import bus1000 from '../../assets/bus-sotra-1000.webp'
import bus700 from '../../assets/bus-sotra-700.webp'
import styles from './Hero.module.css'

/** Section héro : texte d'accroche, photo du bus articulé, carte « Voyagez simplement ». */
export default function Hero() {
  const handleAction = useLinkAction()
  const revealRef = useReveal<HTMLElement>()

  return (
    <section
      ref={revealRef}
      className={styles.hero}
      id="accueil"
      aria-labelledby="hero-title"
    >
      {/* Motifs décoratifs inspirés du mouvement : trajet en pointillés et grille de points */}
      <svg className={styles.decoRoute} viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <path
          d="M-24 168c60 8 86-52 148-40s88 74 156 48c40-16 66-58 88-96"
          stroke="#009a4d"
          strokeOpacity="0.22"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="0.1 11"
        />
        <circle cx="124" cy="128" r="4.5" fill="#009a4d" fillOpacity="0.4" />
        <circle cx="124" cy="128" r="10.5" stroke="#009a4d" strokeOpacity="0.28" strokeWidth="1.6" />
        <circle cx="280" cy="176" r="4" fill="#009a4d" fillOpacity="0.35" />
        <circle cx="330" cy="86" r="4.5" fill="#009a4d" fillOpacity="0.3" />
      </svg>
      <span className={styles.decoDots} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.intro} data-reveal>
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            {HERO.badge}
          </span>
          <h1 className={styles.title} id="hero-title">
            <span className={styles.accent}>{HERO.titleAccent}</span>
            {HERO.title}
          </h1>
          <p className={styles.description}>{HERO.description}</p>
          <div className={styles.ctas}>
            <Button arrow onClick={() => handleAction(HERO.primaryCta.action)}>
              {HERO.primaryCta.label}
            </Button>
            <Button variant="secondary" arrow onClick={() => handleAction(HERO.secondaryCta.action)}>
              {HERO.secondaryCta.label}
            </Button>
          </div>
        </div>

        <figure className={styles.media} data-reveal style={{ '--reveal-delay': '0.12s' } as CSSProperties}>
          <img
            src={bus1400}
            srcSet={`${bus700} 700w, ${bus1000} 1000w, ${bus1400} 1400w`}
            sizes="(max-width: 760px) 92vw, (max-width: 1180px) 94vw, 460px"
            alt={HERO.imageAlt}
            width={1400}
            height={928}
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <aside
          className={styles.steps}
          data-reveal
          style={{ '--reveal-delay': '0.22s' } as CSSProperties}
          aria-labelledby="steps-title"
        >
          <h2 className={styles.stepsTitle} id="steps-title">
            {STEPS_TITLE}
          </h2>
          <ol className={styles.stepsList}>
            {TRAVEL_STEPS.map((step) => (
              <li key={step.number}>
                <span className={styles.stepNumber}>{step.number}</span>
                <span className={styles.stepText}>{step.text}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}
