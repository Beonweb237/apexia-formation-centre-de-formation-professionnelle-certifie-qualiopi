export interface Training {
  id: string;
  title: string;
  domain: string;
  duration: string;
  modality: string;
  level: string;
  description: string;
  outcomes: string[];
  image: string;
  slug: string;
}

export const trainings: Training[] = [
  {
    id: '1',
    title: 'Manager une \u00e9quipe op\u00e9rationnelle',
    domain: 'Management',
    duration: '14 jours',
    modality: 'Pr\u00e9sentiel / Distanciel',
    level: 'Niveau VI',
    description:
      'Acqu\u00e9rez les comp\u00e9tences essentielles pour piloter une \u00e9quipe, d\u00e9l\u00e9guer efficacement et atteindre vos objectifs op\u00e9rationnels.',
    outcomes: ['Chef d\u2019\u00e9quipe', 'Manager op\u00e9rationnel'],
    image: '/formation-management.jpg',
    slug: 'manager-equipe-operationnelle',
  },
  {
    id: '2',
    title: 'Devenez D\u00e9veloppeur Web Full-Stack',
    domain: 'Digital',
    duration: '70 jours',
    modality: 'Pr\u00e9sentiel',
    level: 'Niveau V',
    description:
      'Ma\u00eetrisez le d\u00e9veloppement web front-end et back-end avec les technologies les plus demand\u00e9es sur le march\u00e9.',
    outcomes: ['D\u00e9veloppeur Web', 'Int\u00e9grateur'],
    image: '/formation-digital.jpg',
    slug: 'developpeur-web-full-stack',
  },
  {
    id: '3',
    title: 'Anglais Professionnel \u2014 Niveau B2',
    domain: 'Langues',
    duration: '10 jours',
    modality: 'Hybride',
    level: 'Niveau IV',
    description:
      'Perfectionnez votre anglais professionnel pour communiquer avec aisance dans un contexte international.',
    outcomes: ['Poste international', 'N\u00e9gociation commerciale'],
    image: '/formation-langues.jpg',
    slug: 'anglais-professionnel-b2',
  },
  {
    id: '4',
    title: 'Excel Avanc\u00e9 & Data Analysis',
    domain: 'Bureautique',
    duration: '5 jours',
    modality: 'Pr\u00e9sentiel / Distanciel',
    level: 'Niveau V',
    description:
      'Devenez expert sur Excel \u2014 tableaux crois\u00e9s dynamiques, macros, Power Query et visualisation de donn\u00e9es.',
    outcomes: ['Analyste de donn\u00e9es', 'Assistant de direction'],
    image: '/formation-bureautique.jpg',
    slug: 'excel-avance-data-analysis',
  },
  {
    id: '5',
    title: 'SST \u2014 Sauveteur Secouriste du Travail',
    domain: 'S\u00e9curit\u00e9',
    duration: '2 jours',
    modality: 'Pr\u00e9sentiel',
    level: 'Certification',
    description:
      'Formation obligatoire \u00e0 la premi\u00e8re intervention en entreprise \u2014 gestes de secours et pr\u00e9vention des risques.',
    outcomes: ['SST', 'Responsable HSE'],
    image: '/formation-securite.jpg',
    slug: 'sst-sauveteur-secouriste-travail',
  },
  {
    id: '6',
    title: 'Gestion de Projet Agile',
    domain: 'Management',
    duration: '7 jours',
    modality: 'Hybride',
    level: 'Niveau VI',
    description:
      'Ma\u00eetrisez les m\u00e9thodologies agiles (Scrum, Kanban) pour piloter vos projets avec flexibilit\u00e9 et efficacit\u00e9.',
    outcomes: ['Scrum Master', 'Chef de projet'],
    image: '/formation-management.jpg',
    slug: 'gestion-projet-agile',
  },
];

export const domains = [
  'Toutes',
  'Management',
  'Digital',
  'Langues',
  'Bureautique',
  'S\u00e9curit\u00e9',
];
