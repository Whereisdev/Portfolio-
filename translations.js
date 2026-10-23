/**
 * PORTFOLIO IBRAHIM BORÉ - TRANSLATION DICTIONARY
 * Complete professional translations for French (fr) and English (en)
 * Natural phrasing tailored for recruiters, tech leads, and founders.
 */

const translations = {
  en: {
    meta: {
      title: "Ibrahim Boré — Software Developer | Frontend & Full-Stack",
      description: "Ibrahim Boré — Software developer from Mali. I build complete products across frontend and backend, with a focus on clean code, real-world impact and continuous improvement."
    },
    nav: {
      brand: "ibrahim-bore",
      tabHello: "_hello",
      tabAbout: "_about-me",
      tabProjects: "_projects",
      tabContact: "_contact-me",
      mobileMenuAria: "Open menu",
      langSwitchAria: "Switch language"
    },
    hero: {
      eyebrow: "IBRAHIM BORÉ · SOFTWARE DEVELOPER",
      headline: "I build products,<br>not just interfaces.",
      roleText: "Software developer with a strong bias toward building, shipping and solving real problems.",
      badge: "Open to opportunities · Bamako, Mali · Remote",
      comment1: "// I work across frontend and backend.",
      comment2: "// Looking for an environment where I can contribute,",
      comment3: "// learn from experienced engineers and grow through real-world engineering.",
      btnWork: "View my work",
      btnTalk: "Let's talk"
    },
    about: {
      sidebarActivityExplorer: "Explorer",
      sidebarActivityContact: "Contact",
      treePersonalInfo: "personal-info",
      treeBio: "bio",
      treeLookingFor: "what-i-look-for",
      treeHowIWork: "how-i-work",
      treeSkills: "skills",
      treeEducation: "education",
      eduAutodidact: "Self-taught & Web Dev",
      eduBac: "Baccalaureate & Projects",
      treeContacts: "contacts",
      sidebarAvatarCaption: "// Focus & Build",
      tabFileName: "personal-info.js",
      tabLookingForName: "what-i-look-for.js",
      tabHowIWorkName: "how-i-work.js",
      
      // personal-info.js content
      roleDoc: "Software Developer · Frontend & Full-Stack",
      locationDoc: "Bamako, Mali · Remote",
      bioP1: "I'm Ibrahim Boré, a software developer from Mali.",
      bioP2: "I build complete products — from interfaces to APIs,",
      bioP3: "databases and backend logic — with a focus on clarity,",
      bioP4: "performance and real-world usability.",
      bioP5: "I work across the full stack, using the right tool",
      bioP6: "for each layer of a product.",
      bioP7: "What drives me is taking a real problem,",
      bioP8: "understanding it deeply, and shipping something",
      bioP9: "that people can actually rely on.",
      bioP10: "I'm looking for a team working on meaningful products",
      bioP11: "where strong engineering standards and ownership matter.",
      profileStatus: "Open to opportunities",
      profileLevel: "Full-Stack · Remote",
      
      // what-i-look-for.js content
      lookingForDocTitle: "What I'm Looking For",
      lookingForDoc1: "I'm looking for more than a job title.",
      lookingForDoc2: "I want to work on products that matter — real engineering,",
      lookingForDoc3: "real constraints, real impact.",
      lookingForDoc4: "A team with high standards, where feedback is direct",
      lookingForDoc5: "and quality of work is taken seriously.",
      lookingForDoc6: "Complex problems over repetitive tasks.",
      lookingForDoc7: "Architectural decisions that are explained, not just handed down.",
      lookingForDoc8: "And the space to own a feature end to end,",
      lookingForDoc9: "from understanding the problem to shipping the solution.",
      lookingForDoc10: "If that's the kind of environment you're building,",
      lookingForDoc11: "let's talk.",
      
      // how-i-work.js content
      howIWorkDocTitle: "How I Work",
      step1Title: "01 — Understand",
      step1Desc: "I start by understanding the problem before thinking about the implementation.",
      step2Title: "02 — Build",
      step2Desc: "I break the problem down, build incrementally and validate decisions through working software.",
      step3Title: "03 — Improve",
      step3Desc: "I expect my first solution to evolve. Feedback, debugging and code review are part of the process."
    },
    skills: {
      title: "// Skills & Stack",
      frontendTag: "@frontend",
      frontendDetails: "HTML · CSS · JS · React · Next.js",
      backendTag: "@backend",
      backendDetails: "Node.js · Express · REST APIs · PHP",
      dataTag: "@data",
      dataDetails: "SQL · PostgreSQL · Supabase",
      mobileTag: "@mobile",
      mobileDetails: "React Native · Mobile UX",
      toolsTag: "@tools_workflow",
      toolsDetails: "Git · GitHub · Linux · Postman",
      deepeningTag: "@currently_deepening",
      deepeningDetails: "TypeScript · Architecture · Testing",
      levelComfortable: "Proficient",
      levelInProgress: "Applied in projects",
      levelUsedKalanso: "Shipped on Kalanso",
      levelVersionControl: "Daily workflow",
      levelMobileFirst: "Mobile-first",
      levelRestApis: "REST & Services",
      levelRelational: "Relational DB",
      levelDeepening: "Actively advancing"
    },
    projects: {
      sidebarTitle: "projects",
      sidebarContactPrompt: "// Interested in working together?",
      sidebarContactBtn: "Let's talk",
      tabFileName: "projects-info",
      labelProject: "Project",
      labelWhatILearned: "Key engineering work:",
      btnViewProject: "view-project",
      btnViewCode: "view-code",

      // Sushimebko
      sushimebkoTitle: "SUSHIMEBKO",
      sushimebkoSub: "RESTAURANT SHOWCASE WEBSITE",
      sushimebkoDesc: "A restaurant needed a web presence that matched the quality of its experience. I built a fully responsive showcase website focused on brand presentation, intuitive navigation and a polished responsive experience. The goal was to turn a real establishment into a clear, engaging digital experience.",
      sushimebkoLearned: "Full frontend architecture from layout to detail · pixel-accurate design implementation · responsive CSS without a framework",

      // BioArchi Mali
      bioarchiTitle: "BIOARCHI MALI",
      bioarchiSub: "ARCHITECTURE STUDIO WEBSITE",
      bioarchiDesc: "An architecture studio had no digital presence. I built a visual-first website that structures their portfolio of projects, communicates the studio's positioning and creates a coherent identity online. The challenge was making the design feel as considered as the architecture itself.",
      bioarchiLearned: "Visual hierarchy design systems · content-first layout architecture · portfolio UX for professional services",

      // Couverture Vasseur
      couvertureTitle: "COUVERTURE VASSEUR",
      couvertureSub: "LOCAL BUSINESS WEBSITE",
      couvertureDesc: "A roofing company needed a website that converted visitors into quote requests. I built a conversion-optimized site with a structured customer journey: service pages, trust signals, a detailed FAQ, local service areas and a contact flow — deployed and live in production with Next.js.",
      couvertureLearned: "Next.js app architecture and SSR · conversion-focused UX design · production deployment with Tailwind CSS",

      // Kalanso
      kalansoTitle: "KALANSO",
      kalansoSub: "MOBILE EDUCATION APP",
      kalansoDesc: "A mobile application built with React Native to help students prepare for the Baccalauréat exam. I designed the UI, architected the user experience flows and integrated backend features with PHP, including in-app purchase systems. The app shipped to the Play Store and reached real users.",
      kalansoLearned: "React Native architecture and navigation · mobile UX design · payment integration · end-to-end mobile product shipped to production",

      // PrepaBac-Quizz
      prepabacTitle: "PREPABAC-QUIZZ",
      prepabacSub: "INTERACTIVE QUIZ PLATFORM",
      prepabacDesc: "Students preparing for the Bac had no simple way to test themselves online. I built an interactive quiz platform that generates question sets by subject, calculates scores in real time, shows a pass percentage and displays step-by-step explanations. All logic was written in vanilla JavaScript without any framework.",
      prepabacLearned: "Complex state management in vanilla JS · real-time scoring algorithms · reusable component architecture without a framework",

      // Lire pour exister
      lireTitle: "LIRE POUR EXISTER",
      lireSub: "LITERARY ASSOCIATION WEBSITE",
      lireDesc: "A literary association needed a clean, culturally appropriate web presence. I built a polished showcase site with careful attention to typography, readability and subtle CSS animations. The goal was to let the writing and mission speak, without the design getting in the way.",
      lireLearned: "Editorial typography systems · CSS animation choreography · content-driven design for mission-led organisations",

      // Portfolio
      portfolioTitle: "PORTFOLIO",
      portfolioSub: "PERSONAL PORTFOLIO",
      portfolioDesc: "This portfolio. Built with HTML, CSS and vanilla JavaScript, designed to look like a VS Code interface. I built it to showcase my work and practice frontend architecture without any framework. Every section, animation and interaction was written from scratch.",
      portfolioLearned: "Tab navigation with hash routing · IDE-style CSS architecture · lightweight bilingual i18n system"
    },
    contact: {
      sidebarTitle: "contacts",
      sidebarAvatarCaption: "// Let's build something.",
      tabFileName: "contact-form.js",
      formIntro: "// If you're building something serious and looking for a developer who ships clean, reliable work — I'd be glad to talk.",
      labelName: "_name:",
      labelEmail: "_email:",
      labelMessage: "_message:",
      placeholderName: "Your name",
      placeholderEmail: "your.email@example.com",
      placeholderMessage: "Tell me about what you're building and what you're looking for...",
      btnSend: "send-message",
      errNameRequired: "// Name is required",
      errNameLength: "// Must be at least 2 characters",
      errEmailRequired: "// Email is required",
      errEmailInvalid: "// Invalid email format",
      errMessageRequired: "// Message is required",
      errMessageLength: "// Message too short (minimum 5 characters)",
      successStatus: "// Message transmitted successfully! Thank you.",
      previewFileName: "preview.js",
      dateLocale: "en-US",
      dateDefault: "Today"
    },
    footer: {
      findMeIn: "find me in:",
      openToOpportunities: "Open to opportunities · Bamako, Mali · Remote"
    }
  },

  fr: {
    meta: {
      title: "Ibrahim Boré — Développeur Logiciel | Frontend & Full-Stack",
      description: "Ibrahim Boré — Développeur logiciel basé au Mali. Je conçois des produits complets frontend et backend, avec une exigence constante sur la qualité du code et l'impact réel."
    },
    nav: {
      brand: "ibrahim-bore",
      tabHello: "_accueil",
      tabAbout: "_a-propos",
      tabProjects: "_projets",
      tabContact: "_me-contacter",
      mobileMenuAria: "Ouvrir le menu",
      langSwitchAria: "Changer de langue"
    },
    hero: {
      eyebrow: "IBRAHIM BORÉ · DÉVELOPPEUR LOGICIEL",
      headline: "Je construis des produits,<br>pas seulement des interfaces.",
      roleText: "Développeur logiciel avec une forte exigence de construction, de livraison et de résolution de problèmes réels.",
      badge: "À l'écoute d'opportunités · Bamako, Mali · Distanciel",
      comment1: "// Je travaille sur le frontend et le backend.",
      comment2: "// À la recherche d'un environnement où contribuer,",
      comment3: "// apprendre aux côtés d'ingénieurs expérimentés et progresser sur du code en production.",
      btnWork: "Voir mes projets",
      btnTalk: "Me contacter"
    },
    about: {
      sidebarActivityExplorer: "Explorateur",
      sidebarActivityContact: "Contact",
      treePersonalInfo: "infos-personnelles",
      treeBio: "bio",
      treeLookingFor: "ce-que-je-recherche",
      treeHowIWork: "ma-methode",
      treeSkills: "competences",
      treeEducation: "formation",
      eduAutodidact: "Autodidacte & Dév Web",
      eduBac: "Baccalauréat & Projets",
      treeContacts: "contacts",
      sidebarAvatarCaption: "// Rigueur & Réalisation",
      tabFileName: "infos-personnelles.js",
      tabLookingForName: "ce-que-je-recherche.js",
      tabHowIWorkName: "ma-methode.js",
      
      // personal-info.js content
      roleDoc: "Développeur Logiciel · Frontend & Full-Stack",
      locationDoc: "Bamako, Mali · Distanciel",
      bioP1: "Je m'appelle Ibrahim Boré, développeur logiciel au Mali.",
      bioP2: "Je conçois des produits complets — des interfaces aux API,",
      bioP3: "bases de données et logiques métier — avec une exigence",
      bioP4: "constante sur la clarté, la performance et l'utilisabilité.",
      bioP5: "Je travaille sur l'ensemble de la stack, en choisissant",
      bioP6: "le bon outil pour chaque couche du produit.",
      bioP7: "Ce qui me motive, c'est de saisir un vrai problème,",
      bioP8: "de le comprendre en profondeur et de livrer quelque chose",
      bioP9: "sur lequel les utilisateurs peuvent compter.",
      bioP10: "Je recherche une équipe qui travaille sur des produits ambitieux",
      bioP11: "où la qualité d'ingénierie et la responsabilité font la différence.",
      profileStatus: "À l'écoute d'opportunités",
      profileLevel: "Full-Stack · Distanciel",
      
      // what-i-look-for.js content
      lookingForDocTitle: "Ce Que Je Recherche",
      lookingForDoc1: "Je recherche bien plus qu'un simple intitulé de poste.",
      lookingForDoc2: "Je veux travailler sur des produits qui comptent — ingénierie réelle,",
      lookingForDoc3: "contraintes réelles, impact concret.",
      lookingForDoc4: "Une équipe avec des standards élevés, où le feedback est direct",
      lookingForDoc5: "et la qualité du travail prise au sérieux.",
      lookingForDoc6: "Des problèmes complexes plutôt que des tâches répétitives.",
      lookingForDoc7: "Des décisions d'architecture expliquées, pas seulement appliquées.",
      lookingForDoc8: "Et la capacité de porter une fonctionnalité de bout en bout,",
      lookingForDoc9: "de la compréhension du besoin à la mise en production.",
      lookingForDoc10: "Si c'est l'environnement que vous construisez,",
      lookingForDoc11: "parlons-en.",
      
      // how-i-work.js content
      howIWorkDocTitle: "Ma Méthode De Travail",
      step1Title: "01 — Comprendre",
      step1Desc: "Je commence par analyser le besoin et le problème réel avant d'écrire la moindre ligne de code.",
      step2Title: "02 — Construire",
      step2Desc: "Je découpe le problème, développe par étapes incrémentales et valide chaque brique par du logiciel fonctionnel.",
      step3Title: "03 — Améliorer",
      step3Desc: "Une première version est vouée à évoluer : retours, tests, débogage et code reviews font partie de mon processus."
    },
    skills: {
      title: "// Compétences & Stack",
      frontendTag: "@frontend",
      frontendDetails: "HTML · CSS · JS · React · Next.js",
      backendTag: "@backend",
      backendDetails: "Node.js · Express · API REST · PHP",
      dataTag: "@donnees",
      dataDetails: "SQL · PostgreSQL · Supabase",
      mobileTag: "@mobile",
      mobileDetails: "React Native · UX Mobile",
      toolsTag: "@outils_workflow",
      toolsDetails: "Git · GitHub · Linux · Postman",
      deepeningTag: "@approfondissement",
      deepeningDetails: "TypeScript · Architecture · Tests",
      levelComfortable: "Maîtrisé",
      levelInProgress: "Appliqué en projets",
      levelUsedKalanso: "Livré sur Kalanso",
      levelVersionControl: "Flux quotidien",
      levelMobileFirst: "Mobile-first",
      levelRestApis: "REST & Services",
      levelRelational: "Bases relationnelles",
      levelDeepening: "Approfondissement actif"
    },
    projects: {
      sidebarTitle: "projets",
      sidebarContactPrompt: "// Un projet ou une opportunité ?",
      sidebarContactBtn: "Me contacter",
      tabFileName: "infos-projets",
      labelProject: "Projet",
      labelWhatILearned: "Travail d'ingénierie clé :",
      btnViewProject: "voir-le-projet",
      btnViewCode: "voir-le-code",

      // Sushimebko
      sushimebkoTitle: "SUSHIMEBKO",
      sushimebkoSub: "SITE VITRINE DE RESTAURANT",
      sushimebkoDesc: "Conception d'un site vitrine sur mesure pour un restaurant, axé sur la valorisation de la marque, la clarté du menu et une navigation fluide. L'objectif était de traduire l'expérience du lieu physique en une présence web soignée, dynamique et responsive.",
      sushimebkoLearned: "Architecture frontend complète de la maquette au pixel · implémentation fidèle du design · CSS responsive sans framework",

      // BioArchi Mali
      bioarchiTitle: "BIOARCHI MALI",
      bioarchiSub: "SITE D'AGENCE D'ARCHITECTURE",
      bioarchiDesc: "Création du site d'un cabinet d'architecture sans présence web préalable. Mise en valeur de leur portfolio de réalisations, communication claire du positionnement du studio et création d'une identité visuelle cohérente et responsive.",
      bioarchiLearned: "Systèmes de hiérarchie visuelle · architecture de mise en page orientée contenu · UX portfolio pour services professionnels",

      // Couverture Vasseur
      couvertureTitle: "COUVERTURE VASSEUR",
      couvertureSub: "SITE D'ENTREPRISE ARTISANALE",
      couvertureDesc: "Développement d'un site orienté conversion pour une entreprise artisanale de couverture : pages de prestations structurées, éléments de réassurance, FAQ détaillée, zones d'intervention et formulaire de devis — déployé et livré en production avec Next.js.",
      couvertureLearned: "Architecture Next.js avec SSR · UX de conversion client · déploiement production avec Tailwind CSS",

      // Kalanso
      kalansoTitle: "KALANSO",
      kalansoSub: "APPLICATION MOBILE ÉDUCATIVE",
      kalansoDesc: "Application mobile conçue avec React Native pour accompagner les lycéens dans leurs révisions du Baccalauréat. Conception de l'interface, architecture des parcours utilisateurs et intégration backend en PHP avec système d'achats in-app. L'application a été mise en production sur le Play Store et a atteint de vrais utilisateurs.",
      kalansoLearned: "Architecture React Native et navigation · design UX mobile · intégration de paiement · produit mobile livré en production",

      // PrepaBac-Quizz
      prepabacTitle: "PREPABAC-QUIZZ",
      prepabacSub: "PLATEFORME DE QUIZ INTERACTIF",
      prepabacDesc: "Plateforme interactive de révision du Bac permettant aux étudiants de tester leurs connaissances par matière, avec calcul de score instantané, taux de réussite et explications détaillées étape par étape. Entièrement développé en JavaScript vanilla sans framework.",
      prepabacLearned: "Gestion d'état complexe en JavaScript vanilla · algorithmes de score en temps réel · architecture de composants réutilisables sans framework",

      // Lire pour exister
      lireTitle: "LIRE POUR EXISTER",
      lireSub: "SITE D'ASSOCIATION CULTURELLE",
      lireDesc: "Site vitrine pour une association littéraire avec un soin particulier porté à la typographie, à la lisibilité éditoriale et aux micro-animations CSS pour mettre en avant la mission de l'organisation sans artifice superflu.",
      lireLearned: "Systèmes typographiques éditoriaux · chorégraphie d'animations CSS · design au service du contenu pour une organisation culturelle",

      // Portfolio
      portfolioTitle: "PORTFOLIO",
      portfolioSub: "PORTFOLIO PERSONNEL",
      portfolioDesc: "Ce portfolio. Développé en HTML, CSS et JavaScript vanilla dans une esthétique fidèle à l'interface d'un IDE (VS Code). Conçu de zéro pour valoriser mes réalisations et démontrer mes compétences en architecture frontend sans framework.",
      portfolioLearned: "Navigation par onglets avec hash routing · architecture CSS typée IDE · système d'internationalisation bilingue sur mesure"
    },
    contact: {
      sidebarTitle: "contacts",
      sidebarAvatarCaption: "// Construisons ensemble.",
      tabFileName: "contact-form.js",
      formIntro: "// Si vous développez quelque chose de sérieux et recherchez un développeur qui livre un code propre et fiable — je serai ravi d'échanger.",
      labelName: "_nom :",
      labelEmail: "_email :",
      labelMessage: "_message :",
      placeholderName: "Votre nom ou entreprise",
      placeholderEmail: "votre.email@exemple.com",
      placeholderMessage: "Parlez-moi de votre projet et de ce que vous recherchez...",
      btnSend: "envoyer-message",
      errNameRequired: "// Nom obligatoire",
      errNameLength: "// Doit comporter au moins 2 caractères",
      errEmailRequired: "// Email obligatoire",
      errEmailInvalid: "// Format email non valide",
      errMessageRequired: "// Message obligatoire",
      errMessageLength: "// Message trop court (minimum 5 caractères)",
      successStatus: "// Message transmis avec succès ! Merci.",
      previewFileName: "preview.js",
      dateLocale: "fr-FR",
      dateDefault: "Aujourd'hui"
    },
    footer: {
      findMeIn: "trouvez-moi sur :",
      openToOpportunities: "À l'écoute d'opportunités · Bamako, Mali · Distanciel"
    }
  }
};

if (typeof window !== 'undefined') {
  window.translations = translations;
}
if (typeof module !== 'undefined') {
  module.exports = translations;
}
