# sami-abdulsalam.github.io

Portfolio statique (HTML, CSS, JavaScript sans dépendance), publié par GitHub Pages depuis la branche `main`.

## Lancer le site en local

Aucun build n'est nécessaire : ouvrez `index.html` dans un navigateur.

Pour un rendu identique à GitHub Pages, servez le dossier avec n'importe quel serveur statique, par exemple `python -m http.server`, puis ouvrez http://localhost:8000.

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page |
| `style.css` | Styles ; couleurs, polices et espacements en variables en haut du fichier |
| `assets/js/projects.js` | **Données des projets** |
| `assets/js/i18n.js` | Traductions FR/EN de l'interface |
| `assets/js/main.js` | Rendu des projets, sélecteurs de langue et de thème |
| `reports/`, `images/`, `videos/`, `icons/` | Rapports PDF et médias |

## Ajouter un projet

Ajoutez une entrée dans le tableau de `assets/js/projects.js`. La mise en page n'est pas à modifier.

```js
{
  id: "mon-projet",
  year: 2026,
  context: { fr: "Projet personnel", en: "Personal project" },
  title: { fr: "Titre", en: "Title" },
  description: { fr: "Description courte.", en: "Short description." },
  tech: ["C++", "Qt 6"],
  github: "https://github.com/...",
  reports: [{ href: "reports/mon-rapport.pdf", lang: "fr" }],
  media: [{ type: "image", src: "images/capture.png", alt: { fr: "…", en: "…" } }]
}
```

- Seul `title` est obligatoire. Un champ absent n'affiche rien : ni bouton, ni espace vide.
- `lang` indique la langue du rapport, affichée en badge à côté du lien (FR ou EN).
- `featured: true` affiche le projet en grand, en tête de section.
- Les projets sont triés du plus récent au plus ancien selon `year`.

## Modifier un texte de l'interface

Les textes sont dans `assets/js/i18n.js`, une clé par texte, en `fr` et en `en`. Dans `index.html`, un élément porte `data-i18n="clé"` pour son texte, ou `data-i18n-attr="alt:clé"` pour un attribut.
