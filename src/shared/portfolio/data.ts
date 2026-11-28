export const IMAGES = {
  portrait: 'https://cdn.magicpatterns.com/uploads/b1MujGX4A3deNZCqsZPWKr/photo_2026-11-28_17-54-24.jpg',
  finance: 'https://cdn.magicpatterns.com/patterns/generated-images/6e35bedc-6325-424c-ad3c-6be2b3de7de3.jpg',
  restaurant: 'https://cdn.magicpatterns.com/patterns/generated-images/f890a090-403b-4f0f-a8ae-616c7f53118f.jpg',
  dashboard: 'https://cdn.magicpatterns.com/patterns/generated-images/b29a7fb1-9e42-4637-b3c9-392014ac221d.jpg',
  team: 'https://cdn.magicpatterns.com/patterns/generated-images/7203b2cd-b591-47b3-9fd5-245486e2b3d3.jpg',
  kays: 'https://cdn.magicpatterns.com/patterns/generated-images/d54bc95a-4b24-4071-8c4a-4221645e85b6.jpg',
  ecosigna: 'https://cdn.magicpatterns.com/patterns/generated-images/f3ce284d-3505-4f65-8078-ba15b46ada81.jpg',
  portfolio: 'https://cdn.magicpatterns.com/patterns/generated-images/5e9c61e5-82f4-4904-bf74-b0eda84da509.jpg',
}

export const HERO_PILLS = [
  { kind: 'solid', label: 'JULIO ✦' },
  { kind: 'outline', label: 'FULL-STACK' },
  { kind: 'solid', label: 'REACT & NODE.JS' },
  { kind: 'icon-light', label: 'asterisk' },
  { kind: 'outline', label: 'FREELANCE' },
  { kind: 'icon-dark', label: 'code' },
  { kind: 'solid', label: 'REACT NATIVE' },
] as const

export type Project = {
  id: string
  title: string
  category: string
  description: string
  stats: { value: string; label: string }[]
  tech: string[]
  image: string
  demo?: string
  caseStudy: { context: string; problem: string; solution: string; features: string[] }
}

export const PROJECTS: Project[] = [
  {
    id: 'nexus',
    title: 'Nexus ops ERP',
    category: 'Web · 2025',
    description:
      "Refonte complète de l'interface de Nexus ops, un ERP utilisé au quotidien par MTA, une entreprise de logistique et de transport.",
    stats: [
      { value: '1,3 s', label: 'Chargement (vs 4,1 s)' },
      { value: '42', label: 'Composants documentés' },
      { value: 'UX', label: 'Navigation repensée' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    image: IMAGES.dashboard,
    // Lien du site : colle l'adresse entre les guillemets, ex. 'https://monsite.com'
    demo: '',
    caseStudy: {
      context: "ERP utilisé quotidiennement par les équipes de MTA, entreprise de logistique et de transport. Rôle : développeur full-stack principal.",
      problem: "Une interface lente (4,1 s au premier chargement) et une navigation peu intuitive pour un outil ouvert toute la journée.",
      solution: "Refonte complète de l'interface sur un design system documenté, avec un chargement initial ramené à 1,3 s.",
      features: ['Temps de chargement initial réduit de 4,1 s à 1,3 s', 'Design system de 42 composants documentés', 'Navigation plus intuitive et meilleure expérience utilisateur'],
    },
  },
  {
    id: 'kays',
    title: 'Kays',
    category: 'Mobile · 2025',
    description:
      "Application mobile pour les classes d'examen : elle les accompagne dans leurs révisions grâce aux anciens sujets. En cours de développement sur iOS et Android.",
    stats: [
      { value: 'IA', label: 'Studio d’apprentissage' },
      { value: 'Hors-ligne', label: 'Synchro différée' },
      { value: 'Push', label: 'Rappels de révision' },
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'MySQL'],
    image: IMAGES.kays,
    // Lien du site : colle l'adresse entre les guillemets, ex. 'https://monsite.com'
    demo: '',
    caseStudy: {
      context: "Application mobile destinée aux élèves des classes d'examen, encore en cours de développement sur iOS et Android.",
      problem: "Les élèves ont du mal à s'organiser pour réviser et à retrouver les anciens sujets d'examen.",
      solution: "Les anciens sujets réunis dans une application, un studio d'IA pour accompagner l'apprentissage et des rappels de révision.",
      features: ['Un studio d’IA conçu pour aider les élèves dans leur apprentissage', 'Mode hors-ligne complet avec synchronisation différée', 'Notifications push pour les rappels de révision et les alertes de dépassement de seuil'],
    },
  },
  {
    id: 'coteau',
    title: 'Coteau',
    category: 'Web · 2024',
    description:
      "Un site web de restaurant qui permet aux clients de commander en ligne facilement, sans avoir besoin de créer un compte.",
    stats: [
      { value: '98', label: 'Lighthouse mobile' },
      { value: '3 étapes', label: 'Tunnel de commande' },
      { value: '×2,4', label: 'CA en ligne' },
    ],
    tech: ['React', 'Nuxt', 'Node.js', 'Tailwind CSS', 'Figma'],
    image: IMAGES.restaurant,
    // Lien du site : colle l'adresse entre les guillemets, ex. 'https://monsite.com'
    demo: '',
    caseStudy: {
      context: "Site web pour un restaurant souhaitant prendre ses commandes en ligne.",
      problem: "Obliger les clients à créer un compte freinait les commandes en ligne.",
      solution: "Un tunnel de commande en trois étapes, sans création de compte, rapide sur mobile.",
      features: ['Score Lighthouse de 98 sur mobile', 'Tunnel de commande en trois étapes', 'Chiffre d’affaires en ligne multiplié par 2,4'],
    },
  },
  {
    id: 'ecosigna',
    title: 'Ecosigna',
    category: 'Mobile · Grand public',
    description:
      "Un outil grand public pour signaler les insalubrités urbaines, pensé pour fonctionner sur le terrain, même sans connexion.",
    stats: [
      { value: '×2', label: 'Saisie des rapports' },
      { value: 'Hors-ligne', label: 'Fonctionnement complet' },
      { value: 'Synchro', label: 'Différée serveur' },
    ],
    tech: ['React Native', 'TypeScript', 'WatermelonDB', 'Maplibre'],
    image: IMAGES.ecosigna,
    // Lien du site : colle l'adresse entre les guillemets, ex. 'https://monsite.com'
    demo: '',
    caseStudy: {
      context: "Application destinée au grand public pour signaler les insalubrités urbaines.",
      problem: "Les signalements se font sur le terrain, souvent avec une connexion faible ou absente.",
      solution: "Une base locale (WatermelonDB) et une carte Maplibre : tout fonctionne hors ligne, puis se synchronise avec le serveur.",
      features: ['Rapports terrain saisis deux fois plus vite', 'Fonctionnement complet hors connexion', 'Synchronisation différée avec le serveur'],
    },
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    category: 'Interface · 2025',
    description:
      "Mon portfolio personnel, pour présenter mes projets et mes compétences.",
    stats: [
      { value: 'WCAG AA', label: 'Accessibilité 2.1' },
      { value: '92 %', label: 'Couverture de tests' },
      { value: 'Perso', label: 'Projets & compétences' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    image: IMAGES.portfolio,
    // Lien du site : colle l'adresse entre les guillemets, ex. 'https://monsite.com'
    demo: '',
    caseStudy: {
      context: "Projet personnel dont je suis l'auteur et le mainteneur.",
      problem: "Présenter mes projets et mes compétences de façon claire et accessible.",
      solution: "Une interface typée et testée, vérifiée conforme WCAG 2.1 niveau AA.",
      features: ['Conformité WCAG 2.1 niveau AA vérifiée', 'Couverture de tests de 92 %', 'Usage personnel pour présenter mes projets et compétences'],
    },
  },
]

export type Step = {
  year: string
  type: string
  role: string
  company: string
  description: string
  skills: string[]
  icon: 'code' | 'server' | 'briefcase' | 'graduation'
}

export const JOURNEY: Step[] = [
  {
    year: '2026',
    type: 'Aujourd’hui',
    role: 'Développeur full-stack',
    company: 'Studio restaurant · Douala',
    description:
      "Développement d'applications métier pour des clients industriels, du front React jusqu'aux services Node.js. Travail en binôme avec les designers, revues de code systématiques et montée en compétence de l'équipe sur TypeScript.",
    skills: ['React', 'Node.js', 'Express', 'TypeScript'],
    icon: 'server',
  },
  {
    year: '2026',
    type: 'Stage',
    role: 'Stagiaire développeur',
    company: 'MTA Groupe · Douala',
    description:
      "Stage dans une très grande entreprise de logistique et de transport. J'ai travaillé sur Nexus ops, l'ERP qui fait tourner l'entreprise au quotidien.",
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'ERP'],
    icon: 'briefcase',
  },
  {
    year: '2026',
    type: 'Stage',
    role: 'Stagiaire développeur',
    company: 'Novasos · Bonapriso, Douala',
    description:
      "Stage professionnel où j'ai mis mes compétences en pratique en entreprise et appris de nouvelles choses qui m'ont fait avancer dans le monde professionnel.",
    skills: ['React', 'Node.js', 'Travail en équipe'],
    icon: 'briefcase',
  },
  {
    year: '2025',
    type: 'Indépendant',
    role: 'Développeur frontend',
    company: 'Indépendant · Douala',
    description: "Développement des interfaces et intégration API d'un ERP.",
    skills: ['React', 'Figma', 'TypeScript'],
    icon: 'code',
  },
  {
    year: '2024',
    type: 'Formation',
    role: 'Formation professionnelle intensive',
    company: 'Centre de formation GetSmarter',
    description:
      "Une formation très poussée où j'ai pu montrer mon potentiel, apprendre des choses exceptionnelles, renforcer mes compétences et gravir les échelons.",
    skills: ['Développement web', 'JavaScript', 'React'],
    icon: 'graduation',
  },
]

export type GuestMessage = { id: string; name: string; date: string; message: string; pinned?: boolean }

export const GUESTBOOK: GuestMessage[] = [
  { id: 'g1', name: 'Camille R.', date: 'il y a 3 h', message: 'Les pastilles qu’on peut lancer dans le hero, j’ai passé 5 minutes dessus. Superbe travail !', pinned: true },
  { id: 'g2', name: 'Yanis B.', date: 'hier', message: 'Les petits bonhommes en bas qui fuient la souris 😂 Bravo pour le soin du détail.' },
  { id: 'g3', name: 'Léa M.', date: 'il y a 2 jours', message: 'Très propre, on sent la rigueur. Le mode sombre en cercle est top.' },
]
