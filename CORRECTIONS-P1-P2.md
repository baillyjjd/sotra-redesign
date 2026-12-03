# Corrections P1 + P2 — Rapport d'application

**Date** : 3 décembre 2026 · **Périmètre** : correctifs P1 (contrastes WCAG AA) et P2 (skip link, scroll-margin, CTA) validés par le client.
**Direction artistique : préservée** — mêmes teintes SOTRA, mêmes compositions ; seuls les petits textes verts passent à une nuance légèrement plus profonde du même vert.

---

## 1. Fichiers modifiés (6)

### `src/components/ui/Button.module.css`
| Propriété | Avant | Après | Motif |
|---|---|---|---|
| `.primary` background | `--green-600` #009A4D (3,67:1) | `--green-700` #00823F (**4,92:1**) | AA libellé blanc |
| `.primary:hover` background | `--green-700` | `--green-800` #0B6B38 | cohérence du survol |

### `src/components/ui/ArrowLink.module.css`
| Propriété | Avant | Après | Motif |
|---|---|---|---|
| `.link` color | `--green-600` (3,67:1) | `--green-700` #00823F (**4,92:1**) | AA texte 14,7 px |
| `.link:hover` color | `--green-700` | `--green-800` | réserve de contraste au survol |

### `src/components/Footer/Footer.module.css`
| Propriété | Avant | Après | Motif |
|---|---|---|---|
| `.legal` color | `--ink-400` #86948C (3,17:1) | `--ink-500` #5B6B62 (**5,64:1**) | AA petites mentions |

### `src/components/Hero/Hero.module.css`
| Propriété | Avant | Après | Motif |
|---|---|---|---|
| `.badge` color | `--green-700` (4,498:1 — sous le seuil) | `--green-800` #0B6B38 (**6,04:1**) | AA sur fond vert pâle |
| `.grid` colonne texte | `minmax(300px, 380px)` | `minmax(300px, 416px)` | CTA côte à côte (P2) |
| `.ctas` gap | `0.85rem` | `0.75rem` | marge de sécurité CTA (P2) |

### `src/index.css`
- **Ajout** : `scroll-margin-top: 90px` sur `main[id], section[id]` (P2).
- **Ajout** : styles `.skip-link` — masqué hors focus (top −64 px), apparaît en haut au focus, fond vert #00823F / texte blanc (4,92:1).

### `src/App.tsx`
- **Ajout** : `<a className="skip-link" href="#contenu">Aller au contenu principal</a>` en premier élément du DOM.
- **Ajout** : `<main id="contenu" tabIndex={-1}>` (cible focusable du skip link).

**Aucun autre fichier touché.** Contenus éditoriaux, composants fonctionnels et logiques intact. Scripts d'audit (`audit-tools/`) mis à jour hors projet pour les mesures — sans impact sur le site.

## 2. Résultats des vérifications

### 2.1 Contrastes WCAG (mesurés sur les styles appliqués du DOM)
| Combinaison | Avant | Après | AA requis | Verdict |
|---|---|---|---|---|
| Liens d'action cartes (vert/blanc) | 3,67:1 | **4,92:1** | 4,5:1 | ✅ |
| Boutons primaires (blanc/vert) | 3,67:1 | **4,92:1** | 4,5:1 | ✅ |
| Mentions légales footer | 3,17:1 | **5,64:1** | 4,5:1 | ✅ |
| Badge héro (vert/vert pâle) | 4,498:1 | **6,04:1** | 4,5:1 | ✅ |
| Liens navigation (inchangés) | 11,72:1 | 11,72:1 | 4,5:1 | ✅ |
| Titre accent + chiffres d'étapes (grands textes) | 3,67:1 | 3,67:1 | 3:1 | ✅ (inchangés, conformes) |

### 2.2 Vérification ciblée des correctifs : **19/19 PASS**
- Skip link : présent, **premier focusable**, visible au focus (top = 0), contraste 4,92:1, focus déplacé sur `main#contenu` à la validation Entrée.
- `scroll-margin-top: 90px` confirmé sur les 3 cibles d'ancre (`accueil`, `acces-rapides`, `contenu`).
- CTA **côte à côte** à 1440, 1280 et 1181 px (226 px + 168 px, écart 12 px).
- Ancre `#acces-rapides` visible après scroll profond (0 px masqué).
- Mobile 375 : skip link + scroll-margin OK, **0 débordement horizontal**.

### 2.3 Non-régression : **41/41 PASS**
Suite complète rejouée sur le serveur de dev : header collant, ancres, toasts, menu mobile (Échap, scroll-lock, focus piégé), responsive 1440/768/375, clavier, `prefers-reduced-motion` — tous inchangés. Seule évolution attendue : l'ordre de tabulation commence désormais par « Aller au contenu principal ».

### 2.4 Build de production : ✅
`tsc -b && vite build` — 0 erreur. CSS 12,25 Ko (3,66 gzip), JS 233,6 Ko (73,16 gzip). Preview 4173 re-testée : **19/19 PASS**, 0 problème console, rechargement 563 ms.

### 2.5 Vérification visuelle (captures)
- `fix-desktop-1440.png` : composition conforme à la maquette validée, CTA sur une ligne, nuances vertes cohérentes.
- `fix-mobile-375-scrolled.png` : page mobile complète (héro, bus, carte étapes, 4 cartes, footer). *Note : sur les captures pleine page sans défilement réel, les cartes peuvent apparaître transparentes — c'est l'animation d'apparition au scroll, confirmé 4/4 visibles après défilement réel (comportement inchangé, voulu).*

## 3. Non appliqué (en attente de votre accord)
**P3** : preload des polices, `srcset`/`decoding` sur la photo du bus, transformation des liens stub en `<button>` sémantiques, métadonnées Open Graph, variable `--header-h` pour l'offset du menu mobile.
