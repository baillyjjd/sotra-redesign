/**
 * Contenu éditorial du site — centralisé pour être modifié sans toucher aux composants.
 *
 * ⚠️ Aucune donnée opérationnelle (tarifs, horaires, informations officielles) n'est
 * inventée : les rubriques qui n'ont pas encore de page dédiée affichent un message
 * « bientôt disponible » via les notifications (voir hooks/useToast).
 */

export type LinkAction =
  | { kind: 'anchor'; target: string }
  | { kind: 'stub'; message: string }

export interface SiteLink {
  label: string
  action: LinkAction
  active?: boolean
}

/* ----- Navigation principale ----- */
export const NAV_LINKS: SiteLink[] = [
  { label: 'Accueil', action: { kind: 'anchor', target: 'accueil' }, active: true },
  {
    label: 'Nos lignes',
    action: { kind: 'stub', message: 'La page « Nos lignes » sera bientôt disponible.' },
  },
  {
    label: 'Horaires et itinéraires',
    action: { kind: 'stub', message: 'La page « Horaires et itinéraires » sera bientôt disponible.' },
  },
  {
    label: 'Tarifs',
    action: { kind: 'stub', message: 'La page « Tarifs » sera bientôt disponible.' },
  },
  {
    label: 'Actualités',
    action: { kind: 'stub', message: 'La page « Actualités » sera bientôt disponible.' },
  },
  {
    label: 'À propos',
    action: { kind: 'stub', message: 'La page « À propos » sera bientôt disponible.' },
  },
]

export const CLIENT_SPACE: LinkAction = {
  kind: 'stub',
  message: "L'espace client sera bientôt disponible.",
}

/* ----- Section héro ----- */
export interface HeroContent {
  badge: string
  titleAccent: string
  title: string
  description: string
  primaryCta: { label: string; action: LinkAction }
  secondaryCta: { label: string; action: LinkAction }
  imageAlt: string
}

export const HERO: HeroContent = {
  badge: 'Votre mobilité au quotidien',
  titleAccent: 'Abidjan avance.',
  title: 'La SOTRA vous accompagne.',
  description:
    "Des bus modernes et des bateaux-bus pour relier les quartiers d'Abidjan. Explorez le réseau, préparez vos trajets et voyagez en toute sérénité.",
  primaryCta: {
    label: 'Découvrir nos lignes',
    action: { kind: 'anchor', target: 'acces-rapides' },
  },
  secondaryCta: {
    label: 'Nos services',
    action: { kind: 'stub', message: 'La présentation de nos services sera bientôt disponible.' },
  },
  imageAlt:
    'Bus articulé Lémergent de la SOTRA, destination Treichville, sur un parking ensoleillé',
}

/* ----- Carte « Voyagez simplement » ----- */
export const STEPS_TITLE = 'Voyagez simplement'

export interface TravelStep {
  number: string
  text: string
}

export const TRAVEL_STEPS: TravelStep[] = [
  { number: '01.', text: 'Consultez votre ligne.' },
  { number: '02.', text: 'Préparez votre trajet.' },
  { number: '03.', text: 'Voyagez avec la SOTRA.' },
]

/* ----- Accès rapides ----- */
export type IconName = 'route' | 'clock' | 'ticket' | 'boat'

export interface QuickLink {
  title: string
  icon: IconName
  linkLabel: string
  action: LinkAction
}

export const QUICK_LINKS: QuickLink[] = [
  {
    title: 'Trouver une ligne',
    icon: 'route',
    linkLabel: 'Trouver une ligne',
    action: { kind: 'stub', message: 'La recherche de ligne sera bientôt disponible.' },
  },
  {
    title: 'Consulter les horaires',
    icon: 'clock',
    linkLabel: 'Consulter les horaires',
    action: { kind: 'stub', message: 'Les horaires seront bientôt disponibles.' },
  },
  {
    title: 'Tarifs et abonnements',
    icon: 'ticket',
    linkLabel: 'Tarifs et abonnements',
    action: { kind: 'stub', message: 'Les tarifs et abonnements seront bientôt disponibles.' },
  },
  {
    title: 'Nos bateaux-bus',
    icon: 'boat',
    linkLabel: 'Nos bateaux-bus',
    action: { kind: 'stub', message: 'La page « Bateaux-bus » sera bientôt disponible.' },
  },
]
