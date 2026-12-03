# SOTRA — Refonte du site institutionnel

Intégration de la page d'accueil SOTRA (React + TypeScript + Vite), fidèle à la
maquette validée `sotra-redesign/maquette-sotra-accueil.png`.

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # vérification TypeScript + build de production
npm run preview  # prévisualisation du build
```

## Architecture

```
sotra-site/
├── index.html                     Point d'entrée + métadonnées Open Graph / preload police
├── public/
│   ├── favicon.svg                Emblème SOTRA (onglet navigateur)
│   └── og-sotra.jpg               Image de partage 1200×630 (photo réelle du bus + identité)
└── src/
    ├── main.tsx                   Point d'entrée
    ├── App.tsx                    Composition de la page
    ├── index.css                  Design tokens (couleurs SOTRA, ombres, rayons, --header-h) + styles globaux
    ├── assets/
    │   ├── bus-sotra.webp         Photo officielle du bus articulé Lémergent (1400 px, variante max)
    │   ├── bus-sotra-1000.webp    Variante responsive 1000 px (écrans haute densité)
    │   ├── bus-sotra-700.webp     Variante responsive 700 px (mobile : −69 % de poids)
    │   └── fonts/                 Manrope variable, auto-hébergée
    ├── data/
    │   └── content.ts             Tout le contenu éditorial centralisé
    ├── hooks/
    │   ├── toastContext.ts        Contexte partagé des notifications
    │   ├── useToast.ts            Notifications + conversion des actions de liens (scroll / toast)
    │   └── useReveal.ts           Apparition douce au scroll (IntersectionObserver)
    └── components/
        ├── icons.tsx              Icônes SVG au trait réutilisables
        ├── ui/
        │   ├── Button.tsx         Bouton primaire / secondaire
        │   └── ArrowLink.tsx      Lien d'action vert avec flèche
        ├── Logo/                  Emblème bus + wordmark SOTRA
        ├── Header/                Nav collante, état actif, menu burger mobile
        ├── Hero/                  Badge, titre, CTA, photo du bus, carte « Voyagez simplement »
        ├── QuickAccess/           Quatre cartes d'accès rapide
        ├── Footer/                Pied de page sobre
        └── Toast/                 Notifications « bientôt disponible »
```

## Conventions

- **Couleurs** : vert SOTRA `#009A4D` (primaire), blanc (surfaces), anthracite
  `#16211C` (textes), gris très clair `#F3F6F4` (arrière-plan). Aucun bleu dominant.
- **Contenu** : centralisé dans `src/data/content.ts`. Aucun tarif, horaire ou
  information opérationnelle officielle n'est inventé — les rubriques sans page
  dédiée sont des boutons (sémantique d'action) qui affichent une notification
  « bientôt disponible ».
- **Accessibilité** : conforme WCAG AA pour les textes (vert foncé #00823F sur les
  petits textes verts), skip link « Aller au contenu principal », focus visible,
  `prefers-reduced-motion` respecté.
- **Points de rupture** : 1160 px (menu mobile), 1180 px (héro en 2 colonnes),
  1024 px / 760 px / 560 px (grilles et piles).
- **Partage social** : `og:url` et l'URL absolue de `og:image` sont à compléter
  avec le domaine définitif au moment du déploiement.
