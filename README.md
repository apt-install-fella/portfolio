# Portfolio de Fella Bennounas

Site d'une page en HTML, CSS et JavaScript, sans dépendance. Thème : passeport et carnet de voyage.

En ligne : https://apt-install-fella.github.io/portfolio/

## Modifier le site

- Les textes et les projets sont dans `index.html`. Pour ajouter un projet, copie un bloc `<article class="visa">`.
- Les images sont dans `assets/`. Les commentaires de `index.html` montrent où placer ta photo.
- Pour le CV, ajoute `cv.pdf` à la racine et réactive le bouton dans l'en-tête de `index.html`.
- Les couleurs sont en haut de `style.css`.
- Après un changement dans `style.css` ou `script.js`, augmente le numéro `?v=` de leur lien dans `index.html`, sinon les navigateurs gardent l'ancienne version quelques minutes.

## Mise en ligne

Chaque `push` sur `main` déploie le site avec `.github/workflows/deploy.yml`.
