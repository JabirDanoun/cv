# CV éco-conçu avec Next.js — Mémoire

**Jabir Danoun — BUT Informatique 3ᵉ année** · Site : https://jabirdanoun.github.io/cv/ · Code : https://github.com/JabirDanoun/cv

## 1. Intérêt de Next.js pour un site éco-responsable

1. **Génération statique (SSG / `output: "export"`)** : les pages sont calculées une seule fois au build, et non à chaque visite. Aucun serveur applicatif ne tourne en permanence : un simple hébergement de fichiers (GitHub Pages, CDN) suffit, ce qui réduit le calcul côté serveur et l'infrastructure.
2. **React Server Components** : par défaut, les composants sont rendus côté serveur et n'envoient pas leur code au navigateur. Seuls les composants marqués `"use client"` ajoutent du JavaScript, ce qui oblige à justifier chaque octet d'interactivité.
3. **Découpage automatique du code et chargement différé** : chaque route ne charge que son propre code ; `next/dynamic` et `React.lazy` permettent de ne télécharger un composant lourd que s'il est réellement affiché.
4. **Optimisation des ressources intégrée** : `next/image` (redimensionnement, formats WebP/AVIF, `lazy loading`, dimensions fixées pour éviter les reflows) et `next/font` (polices auto-hébergées et réduites aux caractères utilisés, sans requête vers Google Fonts).
5. **Build optimisé (Turbopack)** : minification, *tree-shaking* et CSS extrait en fichiers statiques mis en cache longtemps grâce à des noms de fichiers hachés.
6. **Rendu incrémental (ISR) et cache** : pour un site plus dynamique, une page peut être régénérée périodiquement au lieu d'être recalculée à chaque requête.

## 2. Bonnes pratiques mises en œuvre sur mon CV

1. **Zéro JavaScript envoyé** : le CV ne contient aucun composant client. Un script post-build (`scripts/strip-js.mjs`) retire le runtime React inutile : **≈ 175 Ko gzip de JS → 0 Ko**.
2. **Poids de page minimal** : HTML 2,1 Ko + CSS 0,9 Ko compressés, soit **≈ 3 Ko et 2 requêtes** pour toute la page.
3. **Aucune ressource externe** : polices système (pas de police téléchargée), aucune image (pas de photo, pas d'icônes), aucun traceur, aucune analytics, aucun CDN tiers.
4. **Thème sombre automatique** (`prefers-color-scheme`) : moins d'énergie consommée sur les écrans OLED, sans bouton ni JavaScript.
5. **Feuille de style d'impression** : version noir et blanc sur une page, sans pied de page — moins d'encre et de papier si le CV est imprimé.
6. **HTML sémantique et accessible** : `lang="fr"`, titres hiérarchisés, `<address>`, `<dl>`, sections étiquetées ; un site lisible par tous et par les moteurs de recherche, sans surcouche.
7. **Hébergement statique mutualisé** : GitHub Pages sert des fichiers via un CDN existant, sans serveur dédié ; le déploiement se fait automatiquement par GitHub Actions uniquement lors d'un *push*.
8. **Maintenabilité** : toutes les données sont dans un seul fichier (`data/cv.ts`), le code tient en trois fichiers, ce qui limite la dette technique et prolonge la durée de vie du site.
