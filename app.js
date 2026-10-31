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
    demoUrl: "https://sushimebko.vercel.app",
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
  const tabButtons = document.querySelectorAll('.tab-btn');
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

function switchTab(tabName) {
  if (!tabName) return;
  AppState.activeTab = tabName;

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

  window.addEventListener('mousemove', (e) => {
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

  // Nombre de particules très limité (sobre et léger)
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 8 : 22;
  const particles = [];

  class DustParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 1.6 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.22;
      this.speedY = Math.random() * 0.25 + 0.08; // Flotte doucement vers le bas
      this.alpha = Math.random() * 0.35 + 0.1;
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

  let animationFrameId;

  function renderLoop() {
    // Si l'onglet est masqué, arrêter l'animation pour économiser les ressources
    if (document.hidden) {
      animationFrameId = requestAnimationFrame(renderLoop);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(renderLoop);
  }

  renderLoop();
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
    closeBtn.addEventListener('click', closeProjectModal);
  }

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
  } catch (e) {
    // LocalStorage indisponible
  }

  // Par défaut, le français est prioritaire selon la demande
  return 'fr';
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
    } catch (e) {}
  }

  document.documentElement.setAttribute('lang', lang);

  const t = translations[lang];
  if (!t) return;

  // Mise à jour balises SEO
  if (t.meta) {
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
    if (val !== undefined) el.textContent = val;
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
