# Mémoire — Un CV éco-conçu avec Next.js

**Jabir Danoun — BUT Informatique 3ᵉ année**
Site : https://jabirdanoun.github.io/cv/ · Code : https://github.com/JabirDanoun/cv
**Résultat EcoIndex : 96 / 100 (note A)** — 1 requête, 39 éléments, 3 Ko.

## 1. Pourquoi Next.js est intéressant pour un site éco-responsable

1. **Les pages sont créées à l'avance.** Next.js génère le HTML une seule fois, au moment du build. Le serveur n'a rien à calculer quand quelqu'un visite le site.
2. **Pas besoin de serveur allumé en permanence.** Le site exporté est un simple dossier de fichiers. Il peut être hébergé gratuitement sur GitHub Pages.
3. **Moins de JavaScript envoyé.** Avec les Server Components, le code reste sur le serveur par défaut. Seuls les composants interactifs envoient du JavaScript au navigateur.
4. **Le code est découpé automatiquement.** Chaque page charge seulement le code dont elle a besoin, et pas celui de tout le site.
5. **Les images et les polices sont optimisées.** `next/image` réduit la taille des images et les charge seulement quand elles sont visibles. `next/font` évite d'appeler Google Fonts.
6. **Les fichiers sont compressés.** Au build, le code est minifié et le code inutile est supprimé.

## 2. Bonnes pratiques appliquées sur mon CV

1. **Zéro JavaScript.** Mon CV n'a pas besoin d'interactivité. J'ai retiré les 175 Ko de JavaScript ajoutés par Next.js.
2. **Une seule requête.** Le CSS est placé directement dans le HTML. Toute la page se charge en une fois.
3. **Une page très simple.** Le HTML contient seulement 39 éléments. La moitié des sites testés par EcoIndex en ont plus de 690.
4. **Aucune ressource externe.** J'utilise les polices du système. Il n'y a ni image, ni traceur, ni publicité.
5. **Un thème sombre automatique.** Le site suit le réglage de l'appareil. Un fond sombre consomme moins sur les écrans OLED.
6. **Une version pour l'impression.** Si on imprime le CV, il sort en noir et blanc, sans décoration. Cela économise de l'encre et du papier.
7. **Un hébergement sobre.** GitHub Pages utilise des serveurs déjà existants. Le site est mis à jour seulement quand je modifie le code.
