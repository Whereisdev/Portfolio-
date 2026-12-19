/**
 * PORTFOLIO IBRAHIM BORÉ — APPLICATION LOGIC
 * Navigation, Faisceau de lampe, Poussières flottantes, Fils rouges du tableau d'enquête,
 * Modal de dossiers de projets, validation de formulaire et système bilingue.
 */

// État global
const AppState = {
  currentLang: 'fr',
  activeTab: 'hello',
  activeProjectModal: null
};

// Données authentiques des projets pour les dossiers d'enquête détaillés
const ProjectsData = {
  sushimebko: {
    id: "sushimebko",
    number: "01",
    title: "SUSHIMEBKO",
    categoryFr: "Site vitrine de restaurant",
    categoryEn: "Restaurant showcase website",
    image: "Sushitimebko.png",
    statusFr: "DOSSIER CLÔTURÉ · EN PRODUCTION",
    statusEn: "CASE CLOSED · IN PRODUCTION",
    needFr: "Un restaurant avait besoin d'une présence web à la hauteur de son expérience culinaire pour présenter clairement son menu et valoriser sa marque.",
    needEn: "A dining restaurant needed an online showcase that reflected its culinary quality and made its menu easy to explore.",
    solutionFr: "Conception d'un site vitrine responsive axé sur l'identité visuelle, la navigation claire dans la carte et une ergonomie fluide sur tous les supports.",
    solutionEn: "Designed and built a responsive showcase site focused on brand presentation, menu readability, and cross-device experience.",
    contribFr: "Développement frontend complet sous React.js, stylisation CSS responsive sur-mesure sans framework superflu et optimisation des temps de chargement.",
    contribEn: "Complete frontend development using React.js, tailored responsive CSS without unnecessary frameworks, and performance tuning.",
    learnedFr: "Structuration d'un projet frontend de la maquette au détail, travail rigoureux sur les intentions graphiques et architecture CSS réutilisable.",
    learnedEn: "Structuring frontend applications from layout intent to final details and building resilient responsive CSS.",
    techs: ["React.js", "JavaScript ES6", "HTML5", "CSS3", "UI/UX", "Mobile First"],
    demoUrl: "https://sushitimebko.vercel.app/",
    codeUrl: null
  },
  bioarchi: {
    id: "bioarchi",
    number: "02",
    title: "BIOARCHI MALI",
    categoryFr: "Studio d'architecture",
    categoryEn: "Architecture studio",
    image: "bioarchi.png",
    statusFr: "DOSSIER CLÔTURÉ · EN PRODUCTION",
    statusEn: "CASE CLOSED · IN PRODUCTION",
    needFr: "Un cabinet d'architecture malien ne disposait d'aucune présence numérique pour valoriser son portfolio de réalisations.",
    needEn: "A Malian architecture studio had no digital presence to showcase its building projects and positioning.",
    solutionFr: "Création d'un site web sobre et épuré centré sur l'image, organisant méthodiquement les projets réalisés et l'approche du studio.",
    solutionEn: "Built a minimalist, visual-first portfolio structuring the studio's projects and brand identity.",
    contribFr: "Intégration HTML/CSS/JS complète, hiérarchisation des contenus visuels et conception d'une mise en page adaptée au domaine architectural.",
    contribEn: "Full HTML/CSS/JS engineering, visual hierarchy tailored for architectural photos, and responsive layouts.",
    learnedFr: "Hiérarchie visuelle au service des projets, systèmes de grilles asymétriques pour portfolios et storytelling sobre.",
    learnedEn: "Visual hierarchy for portfolio showcase, clean layouts, and storytelling through architectural imagery.",
    techs: ["HTML5", "CSS3", "JavaScript", "Visual Storytelling", "Portfolio Design"],
    demoUrl: "https://bioarchi-mali.com",
    codeUrl: null
  },
  "couverture-vasseur": {
    id: "couverture-vasseur",
    number: "03",
    title: "COUVERTURE VASSEUR",
    categoryFr: "Artisan couvreur local",
    categoryEn: "Local roofing contractor",
    image: "couvreur-vasseur.png",
    statusFr: "DOSSIER CLÔTURÉ · EN PRODUCTION",
    statusEn: "CASE CLOSED · IN PRODUCTION",
    needFr: "Une entreprise artisanale de couverture cherchait à convertir ses visiteurs locaux en demandes de devis qualifiées.",
    needEn: "A local roofing business needed a website that converted visitors into qualified quote inquiries.",
    solutionFr: "Site orienté conversion avec parcours de réassurance : présentation des compétences, FAQ détaillée, secteurs d'intervention et formulaire rapide.",
    solutionEn: "Conversion-driven web application with trust-building elements: service discovery, detailed FAQ, local areas, and clear contact flow.",
    contribFr: "Développement avec Next.js pour le routage moderne et le rendu rapide, intégration stylisée avec Tailwind CSS.",
    contribEn: "Development with Next.js for routing and fast rendering, styled with Tailwind CSS according to business goals.",
    learnedFr: "Routage et modèle de rendu Next.js, principes d'UX orientés conversion concrète et mise en production Tailwind CSS.",
    learnedEn: "Next.js routing model, UX applied to real business conversion goals, and production Tailwind CSS workflow.",
    techs: ["Next.js", "Tailwind CSS", "JavaScript", "HTML5", "Stratégie UX", "Conversion"],
    demoUrl: "https://couvreur-vasseur-xi.vercel.app",
    codeUrl: null
  },
  kalanso: {
    id: "kalanso",
    number: "04",
    title: "KALANSO",
    categoryFr: "Application mobile Baccalauréat",
    categoryEn: "Mobile education app",
    image: "Projet4.jpg",
    statusFr: "DOSSIER CLÔTURÉ · DISPONIBLE PLAY STORE",
    statusEn: "CASE CLOSED · AVAILABLE ON PLAY STORE",
    needFr: "Permettre aux élèves de réviser et préparer le Baccalauréat sur smartphone de manière autonome avec des fiches et exercices.",
    needEn: "Enable high school students to revise for the Baccalaureate on smartphones with exercises and study guides.",
    solutionFr: "Application mobile complète sous React Native avec navigation par matières, parcours guidés et fonctionnalités backend en PHP.",
    solutionEn: "Complete mobile app built with React Native with subject navigation, guided quizzes, and PHP backend integration.",
    contribFr: "Contribution à l'ergonomie des écrans mobiles, développement de composants React Native et intégration backend PHP.",
    contribEn: "Contributed to UI design, built React Native components, and integrated backend features with PHP.",
    learnedFr: "Composants et navigation React Native, patterns d'ergonomie mobile, intégration d'achats in-app et contraintes du Google Play Store.",
    learnedEn: "React Native navigation patterns, mobile ergonomics, in-app purchases, and Google Play Store delivery.",
    techs: ["React Native", "PHP", "Mobile UX", "APIs"],
    demoUrl: "https://play.google.com/store/apps/details?id=com.paken.Ok&pli=1",
    codeUrl: null
  },
  prepabac: {
    id: "prepabac",
    number: "05",
    title: "PREPABAC-QUIZZ",
    categoryFr: "Plateforme de quiz interactive",
    categoryEn: "Interactive quiz platform",
    image: "Projet3.png",
    statusFr: "DOSSIER CLÔTURÉ · PROJET OPEN SOURCE",
    statusEn: "CASE CLOSED · OPEN SOURCE",
    needFr: "Les lycéens manquaient d'un outil numérique simple pour tester leurs connaissances en conditions réelles avec score instantané.",
    needEn: "Students preparing for exams had no simple, instant way to test their knowledge online with automatic scoring.",
    solutionFr: "Plateforme interactive générant des questionnaires par matière avec calcul des scores en direct, statistiques et corrections étape par étape.",
    solutionEn: "Interactive quiz platform generating question sets by subject with live score calculation and step-by-step explanations.",
    contribFr: "Développement intégral de la logique applicative en JavaScript vanilla pur (zéro framework lourd).",
    contribEn: "Developed the entire application logic in vanilla JavaScript without any external framework.",
    learnedFr: "Gestion d'état complexe sans framework, manipulation optimisée du DOM et création de composants interactifs réutilisables.",
    learnedEn: "Managing application state in vanilla JS, DOM manipulation, and building interactive quiz flows natively.",
    techs: ["HTML5", "CSS3", "JavaScript ES6", "Algorithmique native"],
    demoUrl: "https://github.com/Whereisdev/PrepaBac-Quizz",
    codeUrl: "https://github.com/Whereisdev/PrepaBac-Quizz"
  },
  lire: {
    id: "lire",
    number: "06",
    title: "LIRE POUR EXISTER",
    categoryFr: "Association littéraire",
    categoryEn: "Literary association website",
    image: "Projet2.png",
    statusFr: "DOSSIER CLÔTURÉ · PROJET OPEN SOURCE",
    statusEn: "CASE CLOSED · OPEN SOURCE",
    needFr: "Une association littéraire avait besoin d'une vitrine sobre et digne pour valoriser ses actions et ses lectures publiques.",
    needEn: "A literary association needed a clean web presence focused on readability and mission clarity.",
    solutionFr: "Site vitrine éditorial mettant l'accent sur la typographie, l'élégance de mise en page et des micro-animations discrètes.",
    solutionEn: "Showcase website with careful attention to typography, readability, and subtle CSS animations.",
    contribFr: "Conception visuelle, choix typographiques, intégration HTML5/CSS3 et animations d'interface fluides.",
    contribEn: "Visual design, typography curation, semantic HTML5/CSS3 markup, and smooth CSS transitions.",
    learnedFr: "La typographie comme élément de design central, animations CSS fluides et respect de l'identité éditoriale.",
    learnedEn: "Typography as design, fluid CSS animations, and designing around meaningful written content.",
    techs: ["HTML5", "CSS3", "JavaScript", "Typographie", "Animations UI"],
    demoUrl: "https://github.com/Whereisdev/Landing-page-Lire-pour-exister-",
    codeUrl: "https://github.com/Whereisdev/Landing-page-Lire-pour-exister-"
  }
};

/**
 * WORK PROJECTS METADATA — SEPARATED FROM MEDIA DISCOVERY
 * Media files are automatically discovered from `projects/<folder>/` via
 * `projects-manifest.js` / `projects-manifest.json` (generated by
 * `scripts/generate-projects-manifest.mjs`).
 *
 * `composition`: 'auto' | 'overlap' | 'split' | 'mosaic'
 * `status`: 'completed' | 'in-progress' | 'experiment'
 */
const WorkProjectsConfig = [
  {
    id: 'bioarchi',
    name: 'Bio Archi',
    folder: 'bio-archi',
    creator: 'Ibrahim Boré',
    url: 'https://bioarchi-mali.com',
    status: 'completed',
    composition: 'auto'
  },
  {
    id: 'sushimebko',
    name: 'SushiTime',
    folder: 'sushitime',
    creator: 'Ibrahim Boré',
    url: 'https://sushitimebko.vercel.app',
    status: 'completed',
    composition: 'auto'
  },
  {
    id: 'baara',
    name: 'Baara',
    folder: 'baara',
    creator: 'Ibrahim Boré',
    url: 'https://baara-web.onrender.com/',
    status: 'in-progress',
    composition: 'auto'
  },
  {
    id: 'couverture-vasseur',
    name: 'Couverture Vasseur',
    folder: 'couverture-vasseur',
    creator: 'Ibrahim Boré',
    url: 'https://couvreur-vasseur-xi.vercel.app',
    status: 'completed',
    composition: 'auto'
  },
  {
    id: 'kalanso',
    name: 'Kalanso',
    folder: 'kalanso',
    creator: 'Ibrahim Boré',
    url: 'https://play.google.com/store/apps/details?id=com.paken.Ok&pli=1',
    status: 'completed',
    composition: 'auto'
  },
  {
    id: 'prepabac',
    name: 'PrepaBac-Quizz',
    folder: 'prepabac-quizz',
    creator: 'Ibrahim Boré',
    url: 'https://github.com/Whereisdev/PrepaBac-Quizz',
    status: 'completed',
    composition: 'auto'
  },
  {
    id: 'lire',
    name: 'Lire pour Exister',
    folder: 'lire-pour-exister',
    creator: 'Ibrahim Boré',
    url: 'https://github.com/Whereisdev/Landing-page-Lire-pour-exister-',
    status: 'completed',
    composition: 'auto'
  }
];

/* ==========================================================================
   INITIALISATION GLOBALE AU CHARGEMENT DU DOM
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initTabs();
  initDeskLamp();
  initDustParticles();
  initProjectModal();
  initContactForm();
  initMobileMenu();
  initHomeWorkPreviews();
  initHomeQuoteVideo();
  initAboutBioPhoto();
  initHomeMobileNav();
  initWorkGallery();
  initWorkFooterReveal();
  initThemeToggle();
  handleHashNavigation();

  // Premier calcul des fils rouges
  setTimeout(() => {
    updateYarnLines();
  }, 150);
});

/* ==========================================================================
   1. GESTION DES ONGLETS ET ROUTAGE (SPA)
   ========================================================================== */
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn, .home-nav-item[data-tab], .home-see-work-btn[data-tab], .work-back-btn[data-tab], .work-footer-home-btn[data-tab], .about-footer-btn[data-tab]');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tabTarget = btn.dataset.tab;
      if (tabTarget) {
        switchTab(tabTarget);
      }
    });
  });
}

function resolveWorkComposition(project, mediaCount) {
  if (project.composition && project.composition !== 'auto') {
    return project.composition;
  }
  if (mediaCount <= 1) return 'single';
  if (mediaCount === 2) return 'two';
  if (mediaCount === 3) return 'three';
  return 'mosaic';
}

async function loadProjectsManifest() {
  if (window.PROJECTS_MEDIA_MANIFEST && window.PROJECTS_MEDIA_MANIFEST.projects) {
    return window.PROJECTS_MEDIA_MANIFEST.projects;
  }
  try {
    const res = await fetch('projects-manifest.json');
    if (res.ok) {
      const data = await res.json();
      return data.projects || {};
    }
  } catch (err) {
    // Fallback handled by empty manifest
  }
  return {};
}

async function initWorkGallery() {
  const container = document.getElementById('workGallery');
  if (!container) return;

  const manifestProjects = await loadProjectsManifest();
  const configuredFolders = new Set(WorkProjectsConfig.map((p) => p.folder));

  // Merge configured projects with any newly discovered folders in projects/
  const orderedProjects = [...WorkProjectsConfig];
  Object.keys(manifestProjects).forEach((folder) => {
    if (!configuredFolders.has(folder)) {
      orderedProjects.push({
        id: folder,
        name: manifestProjects[folder].name || folder,
        folder,
        creator: 'Ibrahim Boré',
        url: null,
        status: 'completed',
        composition: 'auto'
      });
    }
  });

  container.innerHTML = '';

  orderedProjects.forEach((project, projectIndex) => {
    const manifestEntry = manifestProjects[project.folder];
    const mediaList = manifestEntry && Array.isArray(manifestEntry.media)
      ? manifestEntry.media
      : [];

    if (!mediaList.length) return;

    const compType = resolveWorkComposition(project, mediaList.length);

    const article = document.createElement('article');
    article.className = 'work-piece';
    article.dataset.composition = compType;
    article.dataset.status = project.status || 'completed';

    const stage = document.createElement('div');
    stage.className = 'work-stage';

    const grid = document.createElement('div');
    grid.className = `work-media-grid work-comp-${compType}`;

    const initialSection = mediaList[0].section || '';

    const metaBar = document.createElement('div');
    metaBar.className = 'work-meta-bar';

    const metaLeft = document.createElement('div');
    metaLeft.className = 'work-meta-left';

    const titleEl = project.url
      ? document.createElement('a')
      : document.createElement('span');
    titleEl.className = 'work-meta-title';
    titleEl.textContent = project.name;
    if (project.url) {
      titleEl.href = project.url;
      titleEl.target = '_blank';
      titleEl.rel = 'noopener noreferrer';
    }

    const sectionEl = document.createElement('span');
    sectionEl.className = 'work-meta-section';
    sectionEl.textContent = initialSection;

    metaLeft.appendChild(titleEl);
    if (initialSection) {
      metaLeft.appendChild(sectionEl);
    }

    const metaRight = document.createElement('div');
    metaRight.className = 'work-meta-right';

    const creatorName = project.creator || 'Ibrahim Boré';
    const madeByLabel = document.createElement('span');
    madeByLabel.className = 'work-meta-madeby';
    madeByLabel.textContent = 'Made by';

    const creatorBadge = document.createElement('span');
    creatorBadge.className = 'work-creator-badge';
    creatorBadge.setAttribute('tabindex', '0');

    const creatorAvatar = document.createElement('img');
    creatorAvatar.className = 'work-creator-avatar';
    creatorAvatar.src = 'avatar-home.webp';
    creatorAvatar.alt = creatorName;
    creatorAvatar.width = 20;
    creatorAvatar.height = 20;
    creatorAvatar.loading = 'lazy';
    creatorAvatar.decoding = 'async';

    const creatorTooltip = document.createElement('span');
    creatorTooltip.className = 'work-creator-name';
    creatorTooltip.textContent = creatorName;

    creatorBadge.appendChild(creatorAvatar);
    creatorBadge.appendChild(creatorTooltip);
    metaRight.appendChild(madeByLabel);
    metaRight.appendChild(creatorBadge);

    metaBar.appendChild(metaLeft);
    metaBar.appendChild(metaRight);

    mediaList.forEach((item, mediaIndex) => {
      const slot = document.createElement('div');
      slot.className = 'work-media-slot';
      if (item.section) {
        slot.dataset.section = item.section;
      }

      if (item.type === 'video') {
        const video = document.createElement('video');
        video.className = 'work-media-el';
        video.src = item.src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = projectIndex === 0 ? 'metadata' : 'none';
        video.setAttribute('aria-label', `${project.name} — ${item.section || 'Preview'}`);
        slot.appendChild(video);
      } else {
        const img = document.createElement('img');
        img.className = 'work-media-el';
        img.src = item.src;
        img.alt = `${project.name} — ${item.section || 'Preview'}`;
        img.loading = projectIndex === 0 && mediaIndex === 0 ? 'eager' : 'lazy';
        img.decoding = 'async';
        slot.appendChild(img);
      }

      const updateActiveSection = () => {
        if (item.section) {
          sectionEl.textContent = item.section;
        }
      };

      slot.addEventListener('mouseenter', updateActiveSection);
      slot.addEventListener('click', updateActiveSection);

      grid.appendChild(slot);
    });

    grid.addEventListener('mouseleave', () => {
      sectionEl.textContent = initialSection;
    });

    stage.appendChild(grid);
    article.appendChild(stage);
    article.appendChild(metaBar);
    container.appendChild(article);
  });

  // Autoplay/pause videos based on viewport visibility for performance
  const videos = container.querySelectorAll('video.work-media-el');
  if (videos.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => { });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    videos.forEach((v) => observer.observe(v));
  }
}

function initWorkFooterReveal() {
  const note = document.getElementById('workFooterNote');
  const footer = note ? note.closest('.work-footer') : null;
  if (!note || !footer) return;

  const rawNote =
    (typeof translations !== 'undefined' &&
      translations[AppState.currentLang] &&
      translations[AppState.currentLang].work &&
      translations[AppState.currentLang].work.footerNote) ||
    'the best is yet to come';
  const words = [...rawNote.split(/\s+/), '...'];
  note.innerHTML = '';

  let charIndex = 0;

  words.forEach((word, wordIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = word === '...' ? 'work-reveal-word work-footer-dots' : 'work-reveal-word';

    for (const ch of word) {
      const charSpan = document.createElement('span');
      charSpan.className = 'work-reveal-char';
      charSpan.textContent = ch;
      const delayMs = charIndex * 28 + wordIdx * 45;
      charSpan.style.transitionDelay = `${delayMs}ms`;
      wordSpan.appendChild(charSpan);
      charIndex += 1;
    }

    note.appendChild(wordSpan);
    if (wordIdx < words.length - 1) {
      note.appendChild(document.createTextNode(' '));
    }
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    footer.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          footer.classList.add('is-visible');
          observer.unobserve(footer);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(footer);
}

function initThemeToggle() {
  const buttons = [
    document.getElementById('themeToggleBtn'),
    document.getElementById('workThemeToggleBtn')
  ].filter(Boolean);

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.body.classList.toggle('theme-light', isLight);
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    });
  };

  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('preferredTheme');
    if (stored === 'light' || stored === 'dark') {
      savedTheme = stored;
    }
  } catch (e) { }

  applyTheme(savedTheme);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('theme-light') ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('preferredTheme', nextTheme);
      } catch (e) { }
    });
  });
}

function initHomeWorkPreviews() {
  const list = document.querySelector('.home-work-list');
  const items = document.querySelectorAll('.home-work-item');
  if (!list || !items.length) return;

  const isTouchDevice = () => window.matchMedia('(hover: none)').matches || window.innerWidth <= 640;

  const resetAllPreviews = () => {
    items.forEach(item => item.classList.remove('is-preview-open'));
    list.classList.remove('has-active-item');
  };

  items.forEach(item => {
    const link = item.querySelector('.home-work-link');
    if (!link) return;

    link.addEventListener('click', (e) => {
      if (!isTouchDevice()) {
        link.blur();
        resetAllPreviews();
        return;
      }

      if (!item.classList.contains('is-preview-open')) {
        e.preventDefault();
        items.forEach(other => other.classList.remove('is-preview-open'));
        item.classList.add('is-preview-open');
        list.classList.add('has-active-item');
      } else {
        link.blur();
        resetAllPreviews();
      }
    });
  });

  window.addEventListener('focus', resetAllPreviews);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) resetAllPreviews();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.home-work-item')) {
      resetAllPreviews();
    }
  });
}

function initHomeQuoteVideo() {
  const quote = document.querySelector('.home-statement');
  const video = document.getElementById('homeBgVideo');
  if (!quote || !video) return;

  let dimTimer = null;

  const unlockAudioOnFirstGesture = () => {
    if (!video.paused && video.muted) {
      video.muted = false;
    }
  };

  document.addEventListener('pointerdown', unlockAudioOnFirstGesture, { once: true });
  document.addEventListener('keydown', unlockAudioOnFirstGesture, { once: true });

  const startVideo = () => {
    clearTimeout(dimTimer);
    document.body.classList.add('is-quote-video');
    video.muted = false;
    video.play().catch(() => {
      // Browser autoplay policy blocks unmuted playback before first click/key gesture
      video.muted = true;
      video.play().catch(() => { });
    });

    dimTimer = setTimeout(() => {
      document.body.classList.add('is-quote-video-dim');
    }, 1900);
  };

  const stopVideo = () => {
    clearTimeout(dimTimer);
    dimTimer = null;
    document.body.classList.remove('is-quote-video', 'is-quote-video-dim');
    video.pause();
  };

  quote.addEventListener('mouseenter', startVideo);
  quote.addEventListener('mouseleave', stopVideo);
  quote.addEventListener('click', () => {
    video.muted = false;
    if (video.paused) {
      video.play().catch(() => { });
    }
  });
}

function initAboutBioPhoto() {
  const bio = document.querySelector('.about-bio');
  if (!bio) return;

  let dimTimer = null;

  const startReveal = () => {
    clearTimeout(dimTimer);
    document.body.classList.add('is-about-photo');
    dimTimer = setTimeout(() => {
      document.body.classList.add('is-about-photo-dim');
    }, 1900);
  };

  const stopReveal = () => {
    clearTimeout(dimTimer);
    dimTimer = null;
    document.body.classList.remove('is-about-photo', 'is-about-photo-dim');
  };

  bio.addEventListener('mouseenter', startReveal);
  bio.addEventListener('mouseleave', stopReveal);
}

function initHomeMobileNav() {
  const toggleBtn = document.getElementById('homeMobileNavToggle');
  const backdrop = document.getElementById('homeNavBackdrop');
  const navLinks = document.querySelectorAll('.home-nav .home-nav-item');
  if (!toggleBtn) return;

  const setOpen = (isOpen) => {
    document.body.classList.toggle('is-home-nav-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(!document.body.classList.contains('is-home-nav-open'));
  });

  if (backdrop) {
    backdrop.addEventListener('click', () => setOpen(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function switchTab(tabName) {
  if (!tabName) return;
  AppState.activeTab = tabName;
  document.body.classList.toggle('is-home', tabName === 'hello');
  document.body.classList.toggle('is-work', tabName === 'projects');
  document.body.classList.toggle('is-about', tabName === 'about');
  if (tabName !== 'about') {
    document.body.classList.remove('is-about-photo', 'is-about-photo-dim');
  }
  if (tabName !== 'hello') {
    document.body.classList.remove('is-quote-video', 'is-quote-video-dim', 'is-home-nav-open');
    const homeVideo = document.getElementById('homeBgVideo');
    if (homeVideo) homeVideo.pause();
  }
  if (tabName === 'skills' || tabName === 'contact') {
    if (typeof window.__resumeDustLoop === 'function') {
      window.__resumeDustLoop();
    }
  }

  // Mise à jour des boutons d'onglets
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    const isTarget = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isTarget);
    btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
  });

  // Mise à jour des sections de vues
  const tabViews = document.querySelectorAll('.tab-view');
  tabViews.forEach(view => {
    if (view.id === `view-${tabName}`) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  // Mise à jour du hash dans l'URL sans rechargement
  if (history.pushState) {
    history.pushState(null, null, `#${tabName}`);
  } else {
    location.hash = `#${tabName}`;
  }

  // Fermer le menu mobile s'il était ouvert
  const navTabs = document.getElementById('navTabs');
  if (navTabs && navTabs.classList.contains('open')) {
    navTabs.classList.remove('open');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  }

  // Si on ouvre l'onglet Projets, recalculer les fils rouges
  if (tabName === 'projects') {
    requestAnimationFrame(() => {
      setTimeout(updateYarnLines, 100);
    });
  }

  // Remonter en haut de page en douceur
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleHashNavigation() {
  const rawHash = window.location.hash.replace('#', '').toLowerCase();
  const validTabs = ['hello', 'about', 'projects', 'skills', 'contact'];

  // Correspondances d'ancres alternatives
  const aliasMap = {
    'accueil': 'hello',
    'a-propos': 'about',
    'projets': 'projects',
    'competences': 'skills'
  };

  const targetTab = aliasMap[rawHash] || (validTabs.includes(rawHash) ? rawHash : 'hello');
  switchTab(targetTab);
}

window.addEventListener('popstate', () => {
  handleHashNavigation();
});

/* ==========================================================================
   2. FAISCEAU DE LAMPE DE BUREAU INTERACTIF
   ========================================================================== */
function initDeskLamp() {
  const overlay = document.getElementById('lampOverlay');
  if (!overlay) return;

  // Si l'utilisateur préfère réduire les mouvements, garder fixe au centre
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--light-x', '50%');
    document.documentElement.style.setProperty('--light-y', '25%');
    return;
  }

  let targetX = 50;
  let targetY = 20;
  let currentX = 50;
  let currentY = 20;
  let ticking = false;

  const isMinimalView = () =>
    document.body.classList.contains('is-home') ||
    document.body.classList.contains('is-work') ||
    document.body.classList.contains('is-about');

  window.addEventListener('mousemove', (e) => {
    if (isMinimalView()) return;
    // Calcul de l'écart relatif (amplitude douce et limitée pour rester réaliste)
    const normalizedX = (e.clientX / window.innerWidth) - 0.5;
    const normalizedY = (e.clientY / window.innerHeight) - 0.5;

    // Déplacement de max +/- 12% autour du cœur de la lampe
    targetX = 50 + normalizedX * 16;
    targetY = 22 + normalizedY * 12;

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateLampPosition);
    }
  });

  function updateLampPosition() {
    // Interpolation linéaire pour fluidité
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    document.documentElement.style.setProperty('--light-x', `${currentX.toFixed(2)}%`);
    document.documentElement.style.setProperty('--light-y', `${currentY.toFixed(2)}%`);

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      requestAnimationFrame(updateLampPosition);
    } else {
      ticking = false;
    }
  }
}

/* ==========================================================================
   3. PARTICULES DE POUSSIÈRE FLOTTANTES DANS LE FAISCEAU (CANVAS)
   ========================================================================== */
function initDustParticles() {
  const canvas = document.getElementById('dustCanvas');
  if (!canvas) return;

  // Désactiver si préférence de réduction de mouvement
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Nombre de particules très limité (sobre et léger, réduit sur mobile)
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 5 : 20;
  const particles = [];

  class DustParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.speedY = Math.random() * 0.22 + 0.06; // Flotte doucement vers le bas
      this.alpha = isMobile ? (Math.random() * 0.15 + 0.05) : (Math.random() * 0.3 + 0.08);
      this.angle = Math.random() * Math.PI * 2;
    }

    update() {
      this.angle += 0.015;
      this.x += this.speedX + Math.sin(this.angle) * 0.18;
      this.y += this.speedY;

      // Boucle infinie
      if (this.y > height + 10) {
        this.y = -10;
        this.x = Math.random() * width;
      }
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 245, 215, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new DustParticle());
  }

  let animationFrameId = null;

  const isMinimalView = () =>
    document.body.classList.contains('is-home') ||
    document.body.classList.contains('is-work') ||
    document.body.classList.contains('is-about');

  function renderLoop() {
    if (document.hidden || isMinimalView()) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(renderLoop);
  }

  window.__resumeDustLoop = () => {
    if (!animationFrameId && !document.hidden && !isMinimalView()) {
      renderLoop();
    }
  };

  if (!isMinimalView()) {
    renderLoop();
  }
}

/* ==========================================================================
   4. FILS ROUGES D'ENQUÊTE DU TABLEAU DE LIÈGE (YARN SVG)
   ========================================================================== */
function updateYarnLines() {
  const projectsView = document.getElementById('view-projects');
  const svgLayer = document.getElementById('yarnSvgLayer');
  const corkboard = document.getElementById('corkboardFrame');
  const indexPin = document.getElementById('pin-index');

  if (!projectsView || !svgLayer || !corkboard || !indexPin) return;

  // Si la vue n'est pas active ou si l'écran est petit (mode vertical mobile), vider les fils
  if (!projectsView.classList.contains('active') || window.innerWidth < 768) {
    svgLayer.innerHTML = '';
    return;
  }

  const corkRect = corkboard.getBoundingClientRect();
  const indexRect = indexPin.getBoundingClientRect();

  // Coordonnées du point central (punaise de l'index) relatives au calque SVG
  const indexX = (indexRect.left + indexRect.width / 2) - corkRect.left;
  const indexY = (indexRect.top + indexRect.height / 2) - corkRect.top;

  // Punaises cibles de chaque dossier
  const projectPins = [
    document.getElementById('pin-sushimebko'),
    document.getElementById('pin-bioarchi'),
    document.getElementById('pin-couverture-vasseur'),
    document.getElementById('pin-kalanso'),
    document.getElementById('pin-prepabac'),
    document.getElementById('pin-lire')
  ].filter(Boolean);

  let pathsHtml = '';

  // 1. Relier chaque punaise de dossier à la punaise centrale
  projectPins.forEach((pin, idx) => {
    const pinRect = pin.getBoundingClientRect();
    const targetX = (pinRect.left + pinRect.width / 2) - corkRect.left;
    const targetY = (pinRect.top + pinRect.height / 2) - corkRect.top;

    // Calcul d'une légère flèche gravitationnelle pour un fil souple réaliste
    const midX = (indexX + targetX) / 2;
    const midY = (indexY + targetY) / 2 + (12 + (idx % 3) * 6);

    pathsHtml += `<path class="yarn-line" d="M ${indexX.toFixed(1)} ${indexY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${targetX.toFixed(1)} ${targetY.toFixed(1)}" />`;
  });

  // 2. Relier subtilement 2 dossiers voisins pour renforcer l'ambiance d'enquête
  if (projectPins.length >= 4) {
    const p1 = projectPins[0].getBoundingClientRect();
    const p2 = projectPins[1].getBoundingClientRect();
    const x1 = (p1.left + p1.width / 2) - corkRect.left;
    const y1 = (p1.top + p1.height / 2) - corkRect.top;
    const x2 = (p2.left + p2.width / 2) - corkRect.left;
    const y2 = (p2.top + p2.height / 2) - corkRect.top;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + 15;

    pathsHtml += `<path class="yarn-line" style="opacity: 0.75;" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" />`;
  }

  svgLayer.innerHTML = pathsHtml;
}

window.addEventListener('resize', () => {
  if (AppState.activeTab === 'projects') {
    updateYarnLines();
  }
});

/* ==========================================================================
   5. MODAL DE DÉTAIL D'UN DOSSIER DE PROJET
   ========================================================================== */
function initProjectModal() {
  const backdrop = document.getElementById('projectModalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeProjectModal();
    });
  }

  // Accessibilité clavier sur les fiches de projets
  document.querySelectorAll('.project-case-file, .strip-item-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeProjectModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && backdrop.classList.contains('open')) {
      closeProjectModal();
    }
  });
}

function openProjectDetail(projectId) {
  const project = ProjectsData[projectId];
  if (!project) return;

  AppState.activeProjectModal = projectId;
  const isEn = AppState.currentLang === 'en';

  const modalBackdrop = document.getElementById('projectModalBackdrop');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalCategory = document.getElementById('modalProjectCategory');
  const modalStatus = document.getElementById('modalProjectStatus');
  const modalImage = document.getElementById('modalProjectImage');
  const modalNeed = document.getElementById('modalProjectNeed');
  const modalSolution = document.getElementById('modalProjectSolution');
  const modalContrib = document.getElementById('modalProjectContrib');
  const modalLearned = document.getElementById('modalProjectLearned');
  const modalTechPills = document.getElementById('modalTechPills');
  const modalDemoLink = document.getElementById('modalDemoLink');
  const modalCodeLink = document.getElementById('modalCodeLink');

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalCategory) modalCategory.textContent = isEn ? project.categoryEn : project.categoryFr;
  if (modalStatus) modalStatus.textContent = isEn ? project.statusEn : project.statusFr;
  if (modalImage) {
    modalImage.src = project.image;
    modalImage.alt = project.title;
  }
  if (modalNeed) modalNeed.textContent = isEn ? project.needEn : project.needFr;
  if (modalSolution) modalSolution.textContent = isEn ? project.solutionEn : project.solutionFr;
  if (modalContrib) modalContrib.textContent = isEn ? project.contribEn : project.contribFr;
  if (modalLearned) modalLearned.textContent = isEn ? project.learnedEn : project.learnedFr;

  // Badges technologiques
  if (modalTechPills) {
    modalTechPills.innerHTML = project.techs
      .map(t => `<span class="case-tech-badge">${t}</span>`)
      .join('');
  }

  // Liens démo & code
  if (modalDemoLink) {
    if (project.demoUrl) {
      modalDemoLink.href = project.demoUrl;
      modalDemoLink.style.display = 'inline-flex';
    } else {
      modalDemoLink.style.display = 'none';
    }
  }

  if (modalCodeLink) {
    if (project.codeUrl) {
      modalCodeLink.href = project.codeUrl;
      modalCodeLink.style.display = 'inline-flex';
    } else {
      modalCodeLink.style.display = 'none';
    }
  }

  if (modalBackdrop) {
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeProjectModal() {
  const modalBackdrop = document.getElementById('projectModalBackdrop');
  if (modalBackdrop) {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
  AppState.activeProjectModal = null;
}

/* ==========================================================================
   6. FORMULAIRE DE CONTACT AVEC VALIDATION RIGOUREUSE
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const inputName = document.getElementById('inputName');
  const inputEmail = document.getElementById('inputEmail');
  const inputMessage = document.getElementById('inputMessage');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('btnSubmitMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const isEn = AppState.currentLang === 'en';

    // Validation Nom
    if (!inputName.value.trim() || inputName.value.trim().length < 2) {
      errorName.textContent = isEn ? "Please enter your name (min. 2 characters)." : "Veuillez renseigner votre nom (au moins 2 caractères).";
      isValid = false;
    } else {
      errorName.textContent = "";
    }

    // Validation Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inputEmail.value.trim() || !emailRegex.test(inputEmail.value.trim())) {
      errorEmail.textContent = isEn ? "Please enter a valid email address." : "Veuillez renseigner une adresse email valide.";
      isValid = false;
    } else {
      errorEmail.textContent = "";
    }

    // Validation Message
    if (!inputMessage.value.trim() || inputMessage.value.trim().length < 10) {
      errorMessage.textContent = isEn ? "Please enter a message (min. 10 characters)." : "Veuillez détailler votre message (au moins 10 caractères).";
      isValid = false;
    } else {
      errorMessage.textContent = "";
    }

    if (!isValid) return;

    // Simulation de transmission réussie de la fiche
    submitBtn.disabled = true;
    formStatus.textContent = isEn ? "Transmission in progress..." : "Transmission en cours...";

    setTimeout(() => {
      formStatus.textContent = isEn ? "✓ Message transmitted successfully! Case filed." : "✓ Fiche transmise avec succès ! Dossier archivé.";
      formStatus.className = "form-status success";
      form.reset();
      submitBtn.disabled = false;

      setTimeout(() => {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }, 7000);
    }, 700);
  });
}

/* ==========================================================================
   7. MENU MOBILE RESPONSIVE
   ========================================================================== */
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navTabs = document.getElementById('navTabs');

  if (mobileBtn && navTabs) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navTabs.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
}

/* ==========================================================================
   8. SYSTÈME BILINGUE (FR / EN)
   ========================================================================== */
function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem('preferredLanguage');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) { }

  // Priorité au français si le navigateur est en français
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ''];
  if (langs.some((l) => typeof l === 'string' && l.toLowerCase().startsWith('fr'))) {
    return 'fr';
  }

  // Priorité au français si le fuseau horaire correspond à un pays francophone
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const francophoneTZ = [
      'Africa/Bamako', 'Europe/Paris', 'Africa/Dakar', 'Africa/Abidjan',
      'Africa/Douala', 'Africa/Kinshasa', 'Africa/Lubumbashi', 'Africa/Libreville',
      'Africa/Niamey', 'Africa/Ouagadougou', 'Africa/Lome', 'Africa/Porto-Novo',
      'Africa/Conakry', 'Africa/Brazzaville', 'Africa/Bangui', 'Africa/Ndjamena',
      'Africa/Nouakchott', 'Africa/Tunis', 'Africa/Algiers', 'Africa/Casablanca',
      'Europe/Brussels', 'Europe/Luxembourg', 'Europe/Monaco', 'America/Montreal'
    ];
    if (francophoneTZ.includes(tz)) {
      return 'fr';
    }
  } catch (e) { }

  return 'en';
}

function initI18n() {
  const initialLang = detectInitialLanguage();
  setLanguage(initialLang, false);

  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selected = btn.dataset.lang;
      if (selected && selected !== AppState.currentLang) {
        setLanguage(selected, true);
      }
    });
  });
}

function setLanguage(lang, savePreference = true) {
  if (lang !== 'fr' && lang !== 'en') lang = 'fr';
  AppState.currentLang = lang;

  if (savePreference) {
    try {
      localStorage.setItem('preferredLanguage', lang);
    } catch (e) { }
  }

  if (savePreference) {
    document.documentElement.setAttribute('lang', lang);
  }

  const t = translations[lang];
  if (!t) return;

  // Mise à jour balises SEO uniquement lors d'un changement explicite de langue
  if (savePreference && t.meta) {
    if (t.meta.title) document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t.meta.description) metaDesc.setAttribute('content', t.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && t.meta.title) ogTitle.setAttribute('content', t.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && t.meta.description) ogDesc.setAttribute('content', t.meta.description);
  }

  // Mise à jour de l'état des boutons de switch
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    const isSelected = btn.dataset.lang === lang;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  });

  // Traduction des éléments data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getTranslationValue(t, key);
    if (val !== undefined) {
      if (typeof val === 'string' && val.includes('<')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  });

  // Traduction des éléments data-i18n-html
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = getTranslationValue(t, key);
    if (val !== undefined) el.innerHTML = val;
  });

  // Si le modal projet est ouvert, actualiser ses textes
  if (AppState.activeProjectModal) {
    openProjectDetail(AppState.activeProjectModal);
  }
}

function getTranslationValue(obj, keyPath) {
  if (!obj || !keyPath) return undefined;
  const parts = keyPath.split('.');
  let current = obj;
  for (const part of parts) {
    if (current === undefined || current === null) return undefined;
    current = current[part];
  }
  return current;
}
