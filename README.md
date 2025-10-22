# DOM Project 2 : Interactive Color Changer

Un mini-projet pour pratiquer le DOM en JavaScript : cliquer sur un bouton change dynamiquement la couleur d’une boîte.

## Objectifs
- Manipuler le DOM (sélection d’éléments, écoute d’événements).
- Générer des couleurs aléatoires.
- Séparer HTML, CSS et JS.

## Structure
```
index.html     -> Structure de la page
styles.css     -> Styles et mise en forme
script.js      -> Logique d’interaction et DOM
```

## Lancer le projet
- Ouvrir `index.html` dans votre navigateur
  - ou clic droit > “Open with Live Server” dans VS Code.

## Comment ça marche
- `DOMContentLoaded` garantit que le code JS s’exécute après le chargement du HTML.
- `document.getElementById` cible `#color-box` et `#change-color-btn`.
- `getRandomColor()` retourne une couleur hex aléatoire (ex: `#A1B2C3`).
- Au clic sur le bouton, on applique la couleur à `colorBox.style.backgroundColor`.

## Personnalisation
- Modifier la couleur par défaut dans `styles.css` (`#color-box { background: ... }`).
- Changer la taille de la boîte (propriétés `width` et `height`).
- Remplacer la génération hex par du RGB si souhaité.

## Dépannage
- Si le bouton ne marche pas, vérifier dans `index.html` que:
  - `script.js` est bien référencé avec `defer`.
  - Les `id` correspondent: `color-box`, `change-color-btn`.
- Ouvrir la console (F12) pour voir d’éventuelles erreurs.

## Publier sur GitHub (Linux)
```bash
cd "/home/talel/Desktop/Software Development Bootcamp with AI skills/DOM Project 2 : Interactive Color Changer"
git init
git add .
git commit -m "Initial commit: Interactive Color Changer"
git branch -M main
git remote add origin https://github.com/VOTRE_UTILISATEUR/dom-project-2-interactive-color-changer.git
git push -u origin main
```