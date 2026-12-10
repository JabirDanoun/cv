# CV — Next.js éco-conçu

CV en export statique Next.js, sans JavaScript côté client (une seule requête, ≈ 2,4 Ko compressés).

- Modifier le contenu : `data/cv.ts`
- Développement : `npm run dev`
- Build : `npm run build` → dossier `out/` (le script `postbuild` retire le JS inutile)

## Déploiement sur GitHub Pages

1. Créer un dépôt public `cv` sur GitHub.
2. Pousser ce dossier sur la branche `main` :
   ```bash
   git init && git add . && git commit -m "CV Next.js" && git branch -M main
   git remote add origin https://github.com/JabirDanoun/cv.git && git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` construit et publie le site à `https://jabirdanoun.github.io/cv/`.
