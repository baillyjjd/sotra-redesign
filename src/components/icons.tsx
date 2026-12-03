import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement>

/** Socle commun : icônes au trait, 24×24, héritant de la couleur du texte. */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

/** Ligne de bus : deux arrêts reliés par un trajet en pointillés. */
export function IconRoute(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="16.4" cy="6.6" r="2.7" />
      <circle cx="16.4" cy="6.6" r="0.4" fill="currentColor" stroke="none" />
      <circle cx="6.9" cy="17.3" r="3" />
      <circle cx="6.9" cy="17.3" r="0.4" fill="currentColor" stroke="none" />
      <path d="M14.2 8.9c-2.3 2.3-1.7 4.5-4.4 6.6" strokeDasharray="0.2 3" />
    </Svg>
  )
}

/** Horaires. */
export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.7" />
      <path d="M12 7.4V12l3.1 1.9" />
    </Svg>
  )
}

/** Tickets / abonnements. */
export function IconTicket(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.5 9.3a2.8 2.8 0 0 1 0 5.4v1.5A1.8 1.8 0 0 0 4.3 18h15.4a1.8 1.8 0 0 0 1.8-1.8v-1.5a2.8 2.8 0 0 1 0-5.4V7.8A1.8 1.8 0 0 0 19.7 6H4.3a1.8 1.8 0 0 0-1.8 1.8Z" />
      <path d="M14.6 7.6v8.8" strokeDasharray="0.2 2.8" />
    </Svg>
  )
}

/** Bateaux-bus. */
export function IconBoat(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 13V9.6A2.1 2.1 0 0 1 9.1 7.5h5.8A2.1 2.1 0 0 1 17 9.6V13" />
      <path d="M4.6 13h14.8l-1.7 4.3a2 2 0 0 1-1.9 1.3H8.2a2 2 0 0 1-1.9-1.3Z" />
      <path d="M11.2 7.5V5.2h3.1" />
      <path d="M3.6 20.9c1.05 0 1.05-.85 2.1-.85s1.05.85 2.1.85 1.05-.85 2.1-.85 1.05.85 2.1.85 1.05-.85 2.1-.85 1.05.85 2.1.85" />
    </Svg>
  )
}

/** Flèche d'action. */
export function IconArrowRight(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M4.8 12h14.4" />
      <path d="M13.4 5.6 19.8 12l-6.4 6.4" />
    </Svg>
  )
}

/** Menu mobile. */
export function IconBurger(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Svg>
  )
}

/** Fermeture. */
export function IconClose(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </Svg>
  )
}

/** Confirmation (notifications). */
export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m8.4 12.3 2.5 2.5 4.7-5.2" />
    </Svg>
  )
}
