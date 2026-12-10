# Mémoire — Mon CV éco-conçu avec Next.js

**Jabir Danoun — BUT Informatique 3ᵉ année**
Site : https://jabirdanoun.github.io/cv/ · Code : https://github.com/JabirDanoun/cv
**EcoIndex : 96 / 100 (note A)** — 1 requête · 39 éléments · 3 Ko

Pour ce projet, j'ai voulu faire un CV en ligne qui soit le plus léger possible, sans pour autant perdre en lisibilité. Mon premier essai avait déjà 92/100 sur EcoIndex. En regardant ce qui comptait dans le score, j'ai réussi à monter à 96.

## 1. Pourquoi Next.js est intéressant pour un site éco-responsable

1. **Les pages sont générées à l'avance.** Avec l'export statique, Next.js crée le HTML une seule fois au moment du build. Du coup, quand quelqu'un visite le site, le serveur n'a rien à calculer, il envoie juste un fichier déjà prêt.
2. **Pas besoin d'un serveur qui tourne en continu.** Le résultat du build, c'est juste un dossier de fichiers. Je l'héberge gratuitement sur GitHub Pages, sans machine dédiée allumée 24h/24 pour mon site.
3. **On envoie moins de JavaScript.** Avec les Server Components, les composants sont rendus côté serveur par défaut. Seuls ceux qu'on marque `"use client"` envoient du code au navigateur, donc on réfléchit avant d'en ajouter.
4. **Le code est découpé tout seul.** Chaque page ne charge que le code dont elle a besoin. Et avec `next/dynamic`, on peut charger un composant lourd seulement au moment où il s'affiche.
5. **Les images et les polices sont optimisées.** `next/image` redimensionne les images, les convertit en WebP/AVIF et ne les charge que quand elles sont visibles. `next/font` héberge les polices en local, sans appel à Google Fonts.
6. **Le build optimise le code.** Turbopack minifie les fichiers et supprime le code qui ne sert pas, donc le navigateur télécharge moins.

## 2. Les bonnes pratiques que j'ai mises en place

1. **Zéro JavaScript.** Même sans interactivité, Next.js ajoutait environ 175 Ko de JavaScript pour React. Comme mon CV n'en a pas besoin, j'ai écrit un petit script qui le retire après le build. La page marche exactement pareil.
2. **Une seule requête.** Mon CSS fait moins d'1 Ko, donc au lieu de le charger dans un fichier à part, je l'intègre directement dans le HTML. Toute la page arrive en une seule requête.
3. **Un HTML le plus simple possible.** Je suis passé de 95 à 39 éléments en enlevant les balises qui ne servaient qu'à la mise en page. Pour comparer, la moitié des sites testés par EcoIndex en ont plus de 690.
4. **Rien d'externe.** J'utilise les polices déjà installées sur l'appareil. Il n'y a pas d'image, pas de traceur, pas d'analytics, donc aucune requête vers un autre site.
5. **Thème sombre automatique.** Le site suit le réglage clair/sombre de l'appareil, sans bouton. Sur les écrans OLED, un fond sombre consomme moins.
6. **Une version pour l'impression.** Si quelqu'un imprime mon CV, il sort en noir et blanc, sans fond ni pied de page. Ça économise de l'encre et du papier.
7. **Un déploiement simple.** Le site est reconstruit par GitHub Actions seulement quand je pousse une modification. Toutes mes infos sont dans un seul fichier (`data/cv.ts`), donc c'est facile à garder à jour.
