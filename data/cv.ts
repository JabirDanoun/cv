// Toutes les données du CV sont ici : modifiez ce fichier, pas les composants.

export const cv = {
  name: "Jabir Danoun",
  title: "Recherche alternance / stage en développement informatique",
  summary:
    "Actuellement en troisième année de BUT Informatique à l'IUT de Lens, je suis à la recherche immédiate d'une alternance en développement informatique, ou d'un stage d'une durée minimum de 14 semaines à partir du 15 mars 2027.",
  contact: {
    email: "jabir.danounpro@gmail.com",
    location: "Wahagnies (59), France",
    extra: "Permis B et véhiculé",
    links: [
      { label: "Portfolio", href: "https://jabirdanoun.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jabir-danoun/" },
    ],
  },
  experience: [
    {
      role: "Stage Développeur PHP / Testeur QA",
      org: "DRASI — Rectorat de Lille",
      period: "Avril — juin 2026",
      points: [
        "Mise en place et automatisation de tests fonctionnels sur des applications PHP conteneurisées avec Docker.",
        "Rédaction de scénarios de test en Cucumber / Gherkin et automatisation de leur exécution avec Cypress.",
        "Consultation et exploitation de bases de données MySQL et PostgreSQL : requêtes SQL, scripts de manipulation de données et analyse via DBeaver.",
        "Configuration et adaptation de fichiers YAML, manipulation de données au format JSON.",
      ],
    },
  ],
  education: [
    {
      role: "BUT Informatique",
      org: "IUT de Lens",
      period: "2024 — 2027",
      points: [
        "Développement logiciel (Java, Python, web, mobile)",
        "Conception orientée objet, UML et design patterns",
        "Bases de données (SQL, modélisation, optimisation)",
        "Développement d'interfaces graphiques et web",
        "Gestion de projet (méthodes Agiles, DevOps)",
        "Tests, documentation et qualité logicielle",
      ],
    },
    {
      role: "Baccalauréat Général",
      org: "Spécialités Mathématiques / Informatique",
      period: "2024",
      points: [],
    },
  ],
  projects: [
    {
      name: "LenSymphony Web",
      description:
        "Application web collaborative en Laravel complétant la bibliothèque Java MusicXML : comptes et rôles (visiteur, utilisateur, arrangeur, administrateur), import et organisation de partitions, création d'arrangements avec rendu audio généré par la bibliothèque Java, commentaires et évaluations.",
    },
    {
      name: "LenSymphony — bibliothèque Java de synthèse musicale",
      description:
        "Lecture et synthèse de partitions au format MusicXML, simulation de différents instruments et génération de fichiers audio. Réalisé en équipe (Git, méthodologie Agile, commits réguliers, tests).",
    },
    {
      name: "Formation back-end Java avec Spring Boot",
      description:
        "Création d'API REST, utilisation de JPA/Hibernate et bonnes pratiques de développement (architecture en couches, tests, Git).",
    },
    {
      name: "Site web en PHP / Laravel",
      description:
        "Projet en équipe : authentification des utilisateurs, gestion de contenus (CRUD), base de données, création de profils utilisateurs.",
    },
    {
      name: "CV éco-conçu",
      description:
        "Ce site : Next.js en export statique, aucun JavaScript côté client, polices système, aucune image ni traceur : une seule requête de ≈ 2,4 Ko.",
      href: "https://github.com/JabirDanoun/cv",
    },
  ],
  skills: [
    { group: "Back-end", items: ["Java / Spring Boot", "PHP / Laravel", "Python / Flask", "SQL"] },
    { group: "Front-end", items: ["HTML / CSS / JavaScript", "Angular / TypeScript", "Ionic"] },
    { group: "Tests", items: ["Cucumber / Gherkin", "Cypress"] },
    { group: "Outils", items: ["Git", "Docker / Podman", "Bash", "Linux / Windows"] },
  ],
} as const;
