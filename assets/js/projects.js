/*
 * Données des projets — seul fichier à modifier pour ajouter un projet.
 *
 * Champs (tous facultatifs sauf `title`) :
 *   id          identifiant unique (sert d'ancre)
 *   year        nombre (ex. 2024) ou texte (ex. "2023–2024") ; sert au tri, plus récent en premier
 *   featured    true pour afficher le projet en grand, en tête de section
 *   context     { fr, en }  ex. "Projet de 2e année · ISIMA"
 *   title       { fr, en }
 *   description { fr, en }
 *   tech        ["C++", "Qt 6", ...]  (noms propres, non traduits)
 *   github      URL du dépôt
 *   reports     [{ href, lang: "fr" | "en", label?: { fr, en } }]
 *   links       [{ href, label: { fr, en } }]  autres liens utiles
 *   media       [{ type: "image" | "video", src, alt: { fr, en }, poster? }]
 */
window.PROJECTS = [
  {
    id: "last-night",
    year: 2026,
    featured: true,
    context: {
      fr: "Projet personnel · game design et développement",
      en: "Personal project · game design and development"
    },
    title: { fr: "Last Night, un jeu jouable dans le navigateur", en: "Last Night, a game you can play in your browser" },
    description: {
      fr: "Un survivors-like en 2D : la nuit tombe sur un cimetière et ne finit jamais. Quatre héros, vingt sorts qui se combinent, des vagues de monstres sans fin et un boss toutes les cinq minutes. Je l'ai écrit en C++17 avec raylib, en binôme avec Claude Code : je décidais du jeu et testais chaque étape, l'IA proposait, écrivait et mesurait. 61 étapes, chacune sur sa propre branche, et un équilibrage vérifié par un simulateur qui joue des milliers de parties. Le jeu est compilé en WebAssembly : vous pouvez y jouer ici même.",
      en: "A 2D survivors-like: night falls on a cemetery and never ends. Four heroes, twenty spells that combine, endless waves of monsters and a boss every five minutes. I wrote it in C++17 with raylib, together with Claude Code: I decided what the game should be and played every step, the AI proposed, wrote and measured. 61 steps, each on its own branch, with balance checked by a simulator that plays thousands of runs. The game is compiled to WebAssembly, so you can play it right here."
    },
    tech: ["C++17", "raylib", "CMake", "WebAssembly", "Claude Code"],
    github: "https://github.com/SamiLumine/project-raylib",
    links: [{ href: "jouer/", label: { fr: "Jouer dans le navigateur", en: "Play in the browser" } }],
    media: [
      {
        type: "image",
        src: "images/LastNight/fight.png",
        alt: { fr: "Un magicien et ses trois premiers sorts face aux chauves-souris de la nuit", en: "A wizard and his first three spells face the bats of the night" }
      },
      {
        type: "image",
        src: "images/LastNight/heroes.png",
        alt: { fr: "Écran de choix parmi les quatre héros", en: "Choosing one of the four heroes" }
      },
      {
        type: "image",
        src: "images/LastNight/title.png",
        alt: { fr: "Écran titre de Last Night", en: "Last Night title screen" }
      }
    ]
  },
  {
    id: "emergency",
    year: 2025,
    featured: true,
    context: {
      fr: "Stage de fin d'études · UiT, Norvège · 5 mois",
      en: "Final-year internship · UiT, Norway · 5 months"
    },
    title: {
      fr: "Évacuation d'urgence en réalité mixte",
      en: "Mixed-reality emergency evacuation"
    },
    description: {
      fr: "Une application de réalité mixte pour casque Meta Quest 3, développée sous Unity 6 en binôme avec Rémi Boudrie. Des flèches de guidage, superposées au bâtiment réel, indiquent le chemin et les portes à franchir pour rejoindre l'issue de secours la plus proche. Couvrir toute l'université s'est révélé trop ambitieux pour la durée du stage : nous avons redéfini le périmètre, atteint les objectifs fixés, puis soigné la documentation pour faciliter la reprise du projet.",
      en: "A mixed-reality app for the Meta Quest 3 headset, built with Unity 6 together with Rémi Boudrie. Guiding arrows overlaid on the real building show the path, and the doors to go through, to reach the nearest emergency exit. Covering the whole university proved too ambitious for the length of the internship, so we narrowed the scope, met the revised goals, and put real care into the documentation so others can pick the project up."
    },
    tech: ["Unity 6", "C#", "OpenXR", "AR Foundation", "Meta Quest 3"],
    github: "https://github.com/SamiLumine/Emergency-Evacuation",
    reports: [
      { href: "reports/sami-emergency.pdf", lang: "en", label: { fr: "Mon rapport", en: "My report" } },
      { href: "reports/remi-emergency.pdf", lang: "en", label: { fr: "Rapport de Rémi Boudrie", en: "Rémi Boudrie's report" } }
    ],
    media: [
      {
        type: "video",
        src: "videos/emergency.mp4",
        alt: {
          fr: "Vidéo de démonstration de l'application sur Meta Quest 3",
          en: "Demo video of the app on Meta Quest 3"
        }
      }
    ]
  },
  {
    id: "learning-qt",
    year: 2026,
    context: { fr: "Projet personnel · en cours", en: "Personal project · ongoing" },
    title: { fr: "Apprendre Qt", en: "Learning Qt" },
    description: {
      fr: "J'apprends Qt en autodidacte, en suivant les cours de Qt Academy. Je commence par Qt Widgets et Qt Designer : interfaces graphiques, architecture événementielle fondée sur les signaux et les slots, composants interactifs et gestion de fichiers. Qt Quick et QML viendront ensuite.",
      en: "I'm teaching myself Qt through the Qt Academy courses. I'm starting with Qt Widgets and Qt Designer: graphical interfaces, an event-driven design built on signals and slots, interactive components and file handling. Qt Quick and QML come next."
    },
    tech: ["C++", "Qt 6", "Qt Widgets", "Qt Designer"],
    github: "https://github.com/SamiLumine/qt-projects",
    links: [{ href: "https://academy.qt.io", label: { fr: "Qt Academy", en: "Qt Academy" } }],
    media: [
      {
        type: "image",
        src: "images/stopwatch.png",
        alt: { fr: "Chronomètre réalisé avec Qt Widgets, avec les boutons Start, Reset et Lap", en: "Stopwatch built with Qt Widgets, with Start, Reset and Lap buttons" }
      }
    ]
  },
  {
    id: "rocket-league-ai",
    year: "2023–2024",
    context: { fr: "Projet de 2e année · ISIMA · équipe de 4", en: "Second-year project · ISIMA · team of 4" },
    title: { fr: "Une IA qui joue à Rocket League", en: "An AI that plays Rocket League" },
    description: {
      fr: "Entraîner un agent à jouer en 1 contre 1 grâce à l'apprentissage par renforcement profond (algorithme PPO), avec RLGym pour simuler le jeu et Stable-Baselines3 pour l'entraînement. Après trois semaines de travail, l'agent maîtrise les bases : aller vers la balle, la frapper et marquer dans des situations simples.",
      en: "Training an agent to play 1v1 matches with deep reinforcement learning (PPO), using RLGym to simulate the game and Stable-Baselines3 for training. After three weeks of work, the agent had the basics down: driving to the ball, hitting it and scoring in simple situations."
    },
    tech: ["Python", "RLGym", "Stable-Baselines3", "PPO"],
    github: "https://github.com/xerneas02/RlGym",
    reports: [{ href: "reports/RLBOT_Project.pdf", lang: "fr" }],
    media: [
      {
        type: "video",
        src: "images/RLBot/bot touch the ball.mp4",
        alt: { fr: "L'agent se dirige vers la balle et la touche", en: "The agent drives to the ball and hits it" }
      },
      {
        type: "image",
        src: "images/RLBot/tensorboard.png",
        alt: { fr: "Courbes d'entraînement dans TensorBoard", en: "Training curves in TensorBoard" }
      }
    ]
  },
  {
    id: "murder-mas",
    year: 2024,
    context: { fr: "Projet de 2e année · ISIMA · trinôme", en: "Second-year project · ISIMA · team of 3" },
    title: { fr: "Murder : simulation multi-agents", en: "Murder: a multi-agent simulation" },
    description: {
      fr: "Une simulation du jeu Murder. Les imposteurs cherchent à éliminer tout le monde, les shérifs à les démasquer, et les crewmates à survivre en accomplissant leurs tâches. Chaque agent dispose de son propre champ de vision et adapte son comportement au contexte ; un crewmate qui termine ses tâches devient shérif.",
      en: "A simulation of the game Murder. Impostors try to eliminate everyone, sheriffs try to unmask them, and crewmates try to survive while completing their tasks. Each agent has its own field of view and adapts its behaviour to the situation; a crewmate who finishes their tasks becomes a sheriff."
    },
    tech: ["C++", "Raylib", "CMake", "UML", "Git"],
    github: "https://github.com/Silver-Ink/Murder_SMA_Raylib/",
    reports: [{ href: "reports/Rapport_Amogus.pdf", lang: "fr" }],
    media: [
      {
        type: "image",
        src: "images/Amogus/image2.png",
        alt: { fr: "Simulation en cours : crewmates en vert, imposteurs en rouge et tâches en jaune sur la carte", en: "Simulation running: green crewmates, red impostors and yellow tasks on the map" }
      },
      {
        type: "image",
        src: "images/Amogus/BIGamogus_blank.png",
        alt: { fr: "Planche de sprites animés des agents", en: "Animated sprite sheet for the agents" }
      }
    ]
  },
  {
    id: "arcade-sdl2",
    year: 2023,
    context: { fr: "Projet de 1re année · ISIMA", en: "First-year project · ISIMA" },
    title: { fr: "Jeu d'arcade en C avec SDL2", en: "Arcade game in C with SDL2" },
    description: {
      fr: "Un jeu 2D écrit en C avec la bibliothèque SDL2 et développé en équipe en une semaine : on y explore plusieurs niveaux en ramassant des pièces.",
      en: "A 2D game written in C with the SDL2 library and built as a team in a single week: you explore several levels while collecting coins."
    },
    tech: ["C", "SDL2", "Git"],
    github: "https://github.com/Le-Riz/ProjetZZ1",
    media: [
      {
        type: "video",
        src: "videos/arcade1.mp4",
        alt: { fr: "Extrait de jeu (vidéo 1)", en: "Gameplay clip (video 1)" }
      },
      {
        type: "video",
        src: "videos/arcade2.mp4",
        alt: { fr: "Extrait de jeu (vidéo 2)", en: "Gameplay clip (video 2)" }
      }
    ]
  },
  {
    id: "openfoodfacts",
    context: { fr: "Projet académique", en: "Academic project" },
    title: { fr: "Nutri-Score à partir d'un code-barres", en: "Nutri-Score from a barcode" },
    description: {
      fr: "Une application Spring Boot qui interroge la base OpenFoodFacts pour retrouver un produit à partir de son code-barres, puis calcule son Nutri-Score. Les produits peuvent être ajoutés à un panier, qui affiche la moyenne de leurs Nutri-Scores.",
      en: "A Spring Boot app that queries the OpenFoodFacts database to look up a product by its barcode, then works out its Nutri-Score. Products can be added to a basket that shows their average Nutri-Score."
    },
    tech: ["Java", "Spring Boot", "OpenFoodFacts"],
    github: "https://github.com/SamiLumine/Projet-OpenFoodFacts",
    media: [
      {
        type: "image",
        src: "images/projet-java.png",
        alt: { fr: "Interface de recherche par code-barres : détail nutritionnel, Nutri-Score et panier", en: "Barcode search interface: nutrition details, Nutri-Score and basket" }
      }
    ]
  }
];
