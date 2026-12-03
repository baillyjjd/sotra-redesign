# Rapport d'audit — Site SOTRA (`sotra-site`)

**Date** : 3 décembre 2026 · **Périmètre** : page d'accueil intégrée (React 19 + TypeScript 7 + Vite 8)
**Méthode** : revue statique du code, tests navigateur automatisés Playwright/Chromium (41 vérifications), build de production, mesures de contraste WCAG, captures 1440 px / 768 px / 375 px.
**Résultat global runtime : 41 PASS · 0 FAIL · 7 observations** — serveur de dev (5173) et build de prod (4173) tous deux testés, **0 erreur console, 0 requête échouée, 0 vulnérabilité npm**.

> ⚠️ Conformément à la consigne, **aucune modification n'a été appliquée** au projet. Ce rapport documente l'état constaté.

---

## 1. Fonctionnalités réellement opérationnelles ✅

| Fonctionnalité | Vérification |
|---|---|
| Chargement & rendu | Networkidle 832 ms (dev), rechargement prod **547 ms**, 0 erreur/warning console |
| Header collant | Persistant au scroll, ombre activée dès 10 px de défilement |
| Ancres de navigation | « Découvrir nos lignes » → défilement fluide vers `#acces-rapides` (scrollY 288), aucune occlusion par le header mesurée à 1440×900 |
| Logo | Retour en haut de page (scrollY = 0) vérifié |
| Notifications (toasts) | Affichage, message correct, **auto-fermeture à ~4,2 s**, fermeture manuelle via ×, `aria-live="polite"` + `role="status"` |
| Menu mobile | Ouverture/fermeture, `aria-expanded` correct, **verrouillage du scroll body**, fermeture **Échap**, fermeture au clic d'un lien, **focus piégé dans le menu** (`inert` sur le fond), « Espace client » présent dans le menu |
| Responsive | 1440 px : 3 colonnes héro + 4 cartes · 768 px : burger, nav desktop masquée, cartes 2×2 · 375 px : 1 colonne, **0 px de débordement horizontal** |
| Clavier & focus | Ordre de tabulation logique (logo → Accueil → …), indicateur `:focus-visible` visible, `prefers-reduced-motion` respecté (tout visible, opacity 1) |
| Sémantique | `lang="fr"`, `<header>/<main>/<footer>`, 1 seul `h1`, hiérarchie h2 correcte (5), `aria-current="page"`, `aria-label` sur les icônes, SVG décoratifs `aria-hidden`, image `alt` descriptif + `width/height` (anti-CLS) |
| Perfs statiques | Manrope auto-hébergée chargée (40 Ko), bus 259 Ko webp avec `fetchPriority="high"`, bundle prod **73 Ko gzip** |
| Qualité code | `tsc -b` 0 erreur · oxlint **0 warning / 0 erreur** · contenu centralisé dans `data/content.ts` · composants réutilisables typés, aucune dépendance superflue (28 paquets) |

## 2. Fonctionnalités visuelles mais non fonctionnelles ℹ️

*Par conception (aucune donnée officielle inventée) — comportement attendu : notification « bientôt disponible ».*

- **5 liens de navigation sur 6** (Nos lignes, Horaires et itinéraires, Tarifs, Actualités, À propos) → toast, aucune navigation réelle.
- **« Espace client »** (barre + menu mobile) → toast, aucun système d'authentification.
- **« Nos services »** (CTA secondaire) → toast.
- **Les 4 cartes d'accès rapide** → toasts ; pas de recherche de ligne, d'horaires, de tarifs ni de page bateaux-bus.
- **Liens du pied de page** → mêmes stubs que la navigation.
- **Carte « Voyagez simplement »** : purement illustrative (étapes non cliquables — choix conforme à la maquette).
- **URL** : aucune route ne change (pas de React Router) — single page volontaire.

## 3. Problèmes détectés ⚠️

### P1 — Contrastes WCAG AA insuffisants (mesurés)
| Combinaison | Mesure | Exigence AA | Verdict |
|---|---|---|---|
| Vert #009A4D / blanc — liens d'action `ArrowLink` (14,7 px gras) | **3,67:1** | 4,5:1 (texte normal) | ❌ |
| Blanc / vert #009A4D — libellés boutons primaires (15,2 px gras) | **3,67:1** | 4,5:1 | ❌ |
| Gris #86948C / blanc — mentions légales footer (13,1 px) | **3,17:1** | 4,5:1 | ❌ |
| Vert #009A4D / fond #F3F6F4 | 3,37:1 | 4,5:1 | ❌ (n'affecte que du texte décoratif de grande taille → acceptable en 3:1) |
| Badge (vert 700 sur vert 050) | 4,50:1 | 4,5:1 | ✅ limite |
| Chiffres d'étapes (24,8 px gras = texte large) | 3,67:1 | 3:1 | ✅ |

Le vert historique #009A4D est conforme pour les **grands textes, icônes et aplats**, mais pas pour le **petit texte courant**.

### P2 — Écarts fonctionnels/structurels
1. **CTA du héro empilés à 1440 px** — mesuré : boutons 226 px + 168 px + gap 14 px = **408 px > colonne 380 px** → retour à la ligne, alors que la maquette validée les affiche côte à côte. (Constaté sur capture `desktop-1440.png`.)
2. **Aucun lien d'évitement** (skip link) vers le contenu principal — le premier Tab va au logo.
3. **Absence de `scroll-margin-top`** sur les sections ancrées : sur une page plus haute (future page réelle), la cible d'ancre serait masquée sous le header de 76 px. Aujourd'hui sans impact car la page est trop courte pour scroller davantage (mesure : scroll max atteint à 288 px).

### P3 — Optimisations et bonnes pratiques
4. Pas de **preload** des polices (risque de FOUT bref malgré `font-display: swap`).
5. Image du bus servie en **1400 px pour un slot ~460 px** : pas de `srcset/sizes` (poids non adapté aux petits écrans), pas de `decoding="async"`.
6. Liens « stub » en `<a href="#">` : sémantiquement discutables (actions, pas des navigations) — clic milieu/long-press non utile ; les CTA qui défilent sont des `<button>`, pas des `<a href="#ancre">` (pas de lien copiable/middle-click).
7. Métadonnées de partage absentes (Open Graph, Twitter Card) — sans effet local, utile au déploiement.
8. Menu mobile : offset `top: 76px` codé en dur (dépend de la hauteur du header — fragile si celle-ci change).

**Non-problèmes vérifiés** : focus ring visible sur « Actualités » dans la capture = comportement correct du `:focus-visible` (artefact du test clavier) ; poids 4 Mo constaté en dev = modules non minifiés de Vite (prod : 73 Ko gzip).

## 4. Corrections recommandées 🎯

*Sans toucher au design validé — par ordre de priorité.*

1. **P1 · Accessibilité AA (3 correctifs de tokens, design préservé)**
   - Utiliser le vert foncé existant `--green-700 (#00823F → 4,92:1)` pour les **petits textes verts** : liens `ArrowLink`, hover/états. Réserver #009A4D aux grands textes, icônes, aplats et dégradés (inchangé visuellement à l'œil sur les petits éléments : même teinte, légèrement plus profonde).
   - Boutons primaires : passer la base à `#00823F` (le hover reste vert) **ou** conserver #009A4D en justifiant une exception « composant UI » — décision à assumer.
   - Mentions légales footer : `--ink-500 (#5B6B62 → 5,64:1)` au lieu de #86948C.
2. **P2 · Ajouter un skip link** « Aller au contenu principal » (visuellement masqué, premier élément focusable, cible `#accueil` ou `<main id="contenu">`).
3. **P2 · `scroll-margin-top: 90px`** sur `#accueil` et `#acces-rapides` (sécurise toutes les futures ancres).
4. **P2 · CTA sur une ligne** : élargir la colonne texte à `minmax(300px, 410px)` ou réduire le padding horizontal des boutons à 1,25rem — ramène 408 → ≤ 380 px sans toucher au style.
5. **P3 · Preload** de `manrope-latin.woff2` dans `index.html` + `srcset` (700/1000/1400 px) et `decoding="async"` sur la photo du bus.
6. **P3 · Remplacer les liens stub `href="#"` par des `<button>` stylés liens** (ou conserver les `<a>` avec `aria-disabled`) ; transformer « Découvrir nos lignes » en `<a href="#acces-rapides">`.
7. **P3 · Métadonnées OG/Twitter** + `scroll-margin` global, et variable CSS `--header-h` pour l'offset du menu mobile.

**Effort estimé** : correctifs 1–4 ≈ 1 h, aucun impact visuel notable ; 5–7 ≈ 1 h supplémentaire.

### Conclusion
Le site est **stable, sans erreur et conforme au comportement attendu** sur tous les points testés (41/41). Les réserves concernent l'accessibilité des petits textes verts (WCAG AA), deux détails structurels (skip link, scroll-margin) et un écart de composition au 1440 px (CTA empilés). Aucune de ces réserves n'est bloquante pour une démonstration ; les correctifs P1/P2 sont recommandés avant toute mise en ligne institutionnelle.

*Artefacts d'audit (hors projet, non versionnés) : `audit-tools/audit.mjs`, `audit-tools/results.json`, captures `audit-tools/screenshots/` (desktop-1440, tablet-768, mobile-375, mobile-375-menu, prod-1440).*
