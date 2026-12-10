import { Language } from '../i18n';

export interface KeyFigure {
  id: string;
  value: string;
  unit: string;
  label: string;
  context: string;
  source: string;
  category: 'contexte' | 'modele';
}

export interface PathwayStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
  outcomes: string[];
}

export interface PartnerEcosystem {
  id: string;
  name: string;
  role: string;
  escaleLink: string;
  examples: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  iconName: 'heart' | 'fist' | 'smile' | 'team' | 'handshake' | 'shield' | 'progress';
}

export interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  pole: 'direction' | 'soins-qualite' | 'recherche-donnees';
  poleLabel: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

const TEAM_MEMBERS_BY_LANG: Record<Language, TeamMember[]> = {
  fr: [
    {
      id: 'ronan-guihard',
      firstName: 'Ronan',
      lastName: 'Guihard',
      role: 'Directeur',
      pole: 'direction',
      poleLabel: 'Direction & Ressources Humaines',
    },
    {
      id: 'abdellah-kouidrat',
      firstName: 'Abdellah',
      lastName: 'Kouidrat',
      role: 'Ingénieur biomédical',
      pole: 'soins-qualite',
      poleLabel: 'Soins, Qualité & Ingénierie',
    },
    {
      id: 'myriam-ammar',
      firstName: 'Myriam',
      lastName: 'Ammar',
      role: 'Coordinatrice parcours patient',
      pole: 'soins-qualite',
      poleLabel: 'Soins, Qualité & Ingénierie',
    },
    {
      id: 'tony-sounkere',
      firstName: 'Tony',
      lastName: 'Sounkere',
      role: 'Responsable qualité, gestion des risques',
      pole: 'soins-qualite',
      poleLabel: 'Soins, Qualité & Ingénierie',
    },
    {
      id: 'lea-creton',
      firstName: 'Léa',
      lastName: 'Creton',
      role: 'Attachée de recherche clinique',
      pole: 'recherche-donnees',
      poleLabel: 'Recherche & Données de santé',
    },
    {
      id: 'anais-bertron',
      firstName: 'Anaïs',
      lastName: 'Bertron',
      role: 'Ergonome',
      pole: 'soins-qualite',
      poleLabel: 'Soins, Qualité & Ingénierie',
    },
    {
      id: 'leine-guessad',
      firstName: 'Leine',
      lastName: 'Guessad',
      role: 'Directrice adjointe',
      pole: 'direction',
      poleLabel: 'Direction & Ressources Humaines',
    },
    {
      id: 'destinee-kibinda',
      firstName: 'Destinee',
      lastName: 'Kibinda',
      role: 'Directrice des Ressources Humaines',
      pole: 'direction',
      poleLabel: 'Direction & Ressources Humaines',
    },
    {
      id: 'nora-ochan',
      firstName: 'Nora',
      lastName: 'Ochan',
      role: 'Data scientist',
      pole: 'recherche-donnees',
      poleLabel: 'Recherche & Données de santé',
    },
    {
      id: 'abdel-jalil-nchouwat',
      firstName: 'Abdel Jalil',
      lastName: 'Nchouwat Moumbagne',
      role: 'Biostatisticien',
      pole: 'recherche-donnees',
      poleLabel: 'Recherche & Données de santé',
    },
  ],
  en: [
    {
      id: 'ronan-guihard',
      firstName: 'Ronan',
      lastName: 'Guihard',
      role: 'Director',
      pole: 'direction',
      poleLabel: 'Management & Human Resources',
    },
    {
      id: 'abdellah-kouidrat',
      firstName: 'Abdellah',
      lastName: 'Kouidrat',
      role: 'Biomedical Engineer',
      pole: 'soins-qualite',
      poleLabel: 'Care, Quality & Engineering',
    },
    {
      id: 'myriam-ammar',
      firstName: 'Myriam',
      lastName: 'Ammar',
      role: 'Patient Pathway Coordinator',
      pole: 'soins-qualite',
      poleLabel: 'Care, Quality & Engineering',
    },
    {
      id: 'tony-sounkere',
      firstName: 'Tony',
      lastName: 'Sounkere',
      role: 'Quality & Risk Manager',
      pole: 'soins-qualite',
      poleLabel: 'Care, Quality & Engineering',
    },
    {
      id: 'lea-creton',
      firstName: 'Léa',
      lastName: 'Creton',
      role: 'Clinical Research Associate',
      pole: 'recherche-donnees',
      poleLabel: 'Research & Health Data',
    },
    {
      id: 'anais-bertron',
      firstName: 'Anaïs',
      lastName: 'Bertron',
      role: 'Ergonomist',
      pole: 'soins-qualite',
      poleLabel: 'Care, Quality & Engineering',
    },
    {
      id: 'leine-guessad',
      firstName: 'Leine',
      lastName: 'Guessad',
      role: 'Deputy Director',
      pole: 'direction',
      poleLabel: 'Management & Human Resources',
    },
    {
      id: 'destinee-kibinda',
      firstName: 'Destinee',
      lastName: 'Kibinda',
      role: 'Human Resources Director',
      pole: 'direction',
      poleLabel: 'Management & Human Resources',
    },
    {
      id: 'nora-ochan',
      firstName: 'Nora',
      lastName: 'Ochan',
      role: 'Data Scientist',
      pole: 'recherche-donnees',
      poleLabel: 'Research & Health Data',
    },
    {
      id: 'abdel-jalil-nchouwat',
      firstName: 'Abdel Jalil',
      lastName: 'Nchouwat Moumbagne',
      role: 'Biostatistician',
      pole: 'recherche-donnees',
      poleLabel: 'Research & Health Data',
    },
  ],
};

const HERO_METRICS_BY_LANG: Record<Language, HeroMetric[]> = {
  fr: [
    {
      value: '79 337',
      label: 'Personnes détenues en France au 1er janvier 2025 (Ministère de la Justice)',
    },
    {
      value: '2 réalités',
      label: 'Un pont entre insertion post-détention et recrutement des entreprises',
    },
    {
      value: '1 interlocuteur',
      label: 'Un référent dédié pour accompagner chaque entreprise partenaire',
    },
    {
      value: '4 étapes',
      label: 'Préparation, mise en relation, tutorat et suivi en prise de poste',
    },
  ],
  en: [
    {
      value: '79,337',
      label: 'People incarcerated in France as of January 1, 2025 (Ministry of Justice)',
    },
    {
      value: '2 realities',
      label: 'A bridge between post-detention reintegration and corporate recruitment',
    },
    {
      value: '1 contact',
      label: 'A dedicated liaison supporting every partner employer',
    },
    {
      value: '4 phases',
      label: 'Job readiness, employer matching, mentoring, and onboarding follow-up',
    },
  ],
};

const KEY_FIGURES_BY_LANG: Record<Language, KeyFigure[]> = {
  fr: [
    {
      id: 'detention-context',
      value: '79 337',
      unit: 'personnes détenues',
      label: 'Population incarcérée en France au 1er janvier 2025',
      context:
        'La sortie de détention confronte de nombreuses personnes à de multiples obstacles pour retrouver un emploi et reconstruire une stabilité sociale.',
      source: 'Ministère de la Justice / DAP & Insee (2025)',
      category: 'contexte',
    },
    {
      id: 'addiction-prevalence',
      value: '> 50 %',
      unit: 'des personnes détenues',
      label: 'Déclarent consommer au moins une substance illicite en détention',
      context:
        'L’enquête nationale relève également 63 % de tabagisme quotidien et environ un tiers de personnes concernées par des troubles liés à l’usage d’alcool.',
      source: 'Enquête ESSPRI — OFDT, INSERM, DREES & DAP (2024)',
      category: 'contexte',
    },
    {
      id: 'precarite-sortie',
      value: '10 à 18 %',
      unit: 'des sortants',
      label: 'Quittent la détention sans solution de logement pérenne',
      context:
        'Sans accompagnement vers l’emploi et coordination avec les soins, la précarité fragilise durablement le retour à la vie active.',
      source: 'DREES, Fédération Addiction & OIP',
      category: 'contexte',
    },
    {
      id: 'recrutement-accompagne',
      value: '100 %',
      unit: 'suivi dédié',
      label: 'Recrutement accompagné avec interlocuteur dédié pour les entreprises',
      context:
        'Nous ne nous limitons pas à la mise en relation : nous suivons l’intégration du salarié et soutenons l’employeur pour favoriser la fidélisation.',
      source: 'Offre entreprise L’Escale',
      category: 'modele',
    },
    {
      id: 'parcours-duree',
      value: '4 phases',
      unit: 'insertion durable',
      label: 'Préparation, mise en relation, tutorat et suivi pendant la prise de poste',
      context:
        'Un accompagnement complet centré sur l’insertion professionnelle et les conditions concrètes du maintien dans l’emploi.',
      source: 'Protocole d’accompagnement L’Escale',
      category: 'modele',
    },
    {
      id: 'soins-coordination',
      value: '0 substitution',
      unit: 'coordination',
      label: 'Travail en lien avec des structures de soins partenaires adaptées',
      context:
        'L’Escale ne remplace pas les professionnels médicaux ou addictologiques : elle coordonne le parcours global en restant centrée sur l’emploi.',
      source: 'Charte de coordination L’Escale',
      category: 'modele',
    },
  ],
  en: [
    {
      id: 'detention-context',
      value: '79,337',
      unit: 'incarcerated individuals',
      label: 'Prison population in France as of January 1, 2025',
      context:
        'Leaving detention confronts many people with multiple barriers when trying to find employment and rebuild social stability.',
      source: 'French Ministry of Justice / DAP & INSEE (2025)',
      category: 'contexte',
    },
    {
      id: 'addiction-prevalence',
      value: '> 50%',
      unit: 'of incarcerated people',
      label: 'Report using at least one illicit substance during detention',
      context:
        'The national survey also notes 63% daily smoking and roughly one third of detainees experiencing alcohol use disorders.',
      source: 'ESSPRI National Survey — OFDT, INSERM, DREES & DAP (2024)',
      category: 'contexte',
    },
    {
      id: 'precarite-sortie',
      value: '10–18%',
      unit: 'of prison leavers',
      label: 'Leave detention without a stable housing solution',
      context:
        'Without structured employment support and healthcare coordination, economic insecurity severely undermines returning to active working life.',
      source: 'DREES, Fédération Addiction & OIP',
      category: 'contexte',
    },
    {
      id: 'recrutement-accompagne',
      value: '100%',
      unit: 'dedicated support',
      label: 'Supported recruitment with a dedicated contact for companies',
      context:
        'We go beyond simple job matching: we follow the employee’s integration and support the employer to boost long-term retention.',
      source: 'L’Escale Corporate Offer',
      category: 'modele',
    },
    {
      id: 'parcours-duree',
      value: '4 phases',
      unit: 'lasting integration',
      label: 'Preparation, employer matching, mentoring, and onboarding follow-up',
      context:
        'Comprehensive guidance focused on professional reintegration and the concrete conditions needed for job retention.',
      source: 'L’Escale Support Protocol',
      category: 'modele',
    },
    {
      id: 'soins-coordination',
      value: '0 substitution',
      unit: 'coordination',
      label: 'Working alongside adapted partner healthcare and addiction centers',
      context:
        'L’Escale never replaces medical or addiction specialists: we coordinate the overall pathway while remaining focused on employment.',
      source: 'L’Escale Coordination Charter',
      category: 'modele',
    },
  ],
};

const PATHWAY_STEPS_BY_LANG: Record<Language, PathwayStep[]> = {
  fr: [
    {
      number: '01',
      title: 'Préparation professionnelle et diagnostic',
      timeframe: 'Avant l’embauche',
      description:
        'Évaluation des compétences, remise à niveau des savoir-être professionnels et identification des freins périphériques dès la sortie de détention.',
      outcomes: [
        'Bilan du parcours, des aptitudes et des envies professionnelles',
        'Ateliers de préparation aux entretiens et aux codes de l’entreprise',
        'Repérage des besoins médicaux, sociaux ou administratifs',
      ],
    },
    {
      number: '02',
      title: 'Coordination avec les structures de soins partenaires',
      timeframe: 'Tout au long du parcours',
      description:
        'L’Escale travaille avec des structures de soins partenaires afin que les personnes qui en ont besoin bénéficient d’un accompagnement médical et addictologique adapté, sans se substituer aux soignants.',
      outcomes: [
        'Orientation fluide vers les professionnels de santé et d’addictologie',
        'Respect de la confidentialité et non-substitution aux acteurs médicaux',
        'Articulation des horaires de suivi avec le projet professionnel',
      ],
    },
    {
      number: '03',
      title: 'Mise en relation et recrutement accompagné',
      timeframe: 'Entrée en poste',
      description:
        'Mise en relation ciblée avec des entreprises confrontées à des difficultés de recrutement, grâce à un interlocuteur dédié qui sécurise la rencontre candidat-employeur.',
      outcomes: [
        'Analyse du poste et des besoins de l’entreprise partenaire',
        'Interlocuteur unique L’Escale dédié à l’employeur',
        'Préparation conjointe de l’accueil et de l’intégration du salarié',
      ],
    },
    {
      number: '04',
      title: 'Tutorat et suivi pendant la prise de poste',
      timeframe: 'Maintien & fidélisation',
      description:
        'Au-delà de la simple mise en relation, L’Escale agit sur les conditions qui favorisent une insertion professionnelle durable grâce à un tutorat régulier en entreprise.',
      outcomes: [
        'Points de suivi réguliers avec le salarié et le tuteur en entreprise',
        'Médiation rapide en cas de difficulté rencontrée sur le poste',
        'Consolidation de l’autonomie, de l’emploi et de la fidélisation',
      ],
    },
  ],
  en: [
    {
      number: '01',
      title: 'Professional preparation and assessment',
      timeframe: 'Before hiring',
      description:
        'Skills evaluation, workplace soft-skills coaching, and early identification of peripheral barriers right upon release from detention.',
      outcomes: [
        'Review of background, core strengths, and career goals',
        'Workshops on job interviews and workplace expectations',
        'Early screening for medical, social, or administrative needs',
      ],
    },
    {
      number: '02',
      title: 'Coordination with partner care facilities',
      timeframe: 'Throughout the pathway',
      description:
        'L’Escale works closely with partner healthcare facilities so individuals who need it receive adapted medical and addiction care—without ever substituting for clinicians.',
      outcomes: [
        'Smooth referral to healthcare and addiction specialists',
        'Strict confidentiality and non-substitution with medical providers',
        'Scheduling care appointments around the employment plan',
      ],
    },
    {
      number: '03',
      title: 'Employer matching & supported recruitment',
      timeframe: 'Job placement',
      description:
        'Targeted matching with companies facing recruitment challenges, guided by a dedicated liaison who secures the candidate-employer introduction.',
      outcomes: [
        'Detailed assessment of the role and partner company needs',
        'A single dedicated L’Escale contact assigned to each employer',
        'Joint preparation for the new hire’s welcome and onboarding',
      ],
    },
    {
      number: '04',
      title: 'Mentoring & follow-up during onboarding',
      timeframe: 'Retention & stability',
      description:
        'Beyond initial placement, L’Escale acts on the practical conditions that make professional integration last through regular on-site mentoring.',
      outcomes: [
        'Regular check-ins with both the employee and company mentor',
        'Rapid mediation if challenges arise on the job',
        'Long-term autonomy, job security, and workforce retention',
      ],
    },
  ],
};

const PARTNER_ECOSYSTEMS_BY_LANG: Record<Language, PartnerEcosystem[]> = {
  fr: [
    {
      id: 'entreprises',
      name: 'Entreprises partenaires',
      role: 'Recruter et fidéliser des salariés motivés sur des métiers en tension ou des besoins opérationnels concrets.',
      escaleLink:
        'L’Escale propose une solution de recrutement accompagnée avec un interlocuteur dédié et un suivi continu pour faciliter l’intégration.',
      examples: 'PME locales · Industries · Logistique · BTP · Services',
    },
    {
      id: 'addicto',
      name: 'Structures de soins et d’addictologie',
      role: 'Assurer l’accompagnement médical et addictologique adapté aux personnes qui en ont besoin.',
      escaleLink:
        'L’Escale ne se substitue jamais à ces professionnels : elle assure l’orientation et la coordination entre le suivi de soins et l’emploi.',
      examples: 'CSAPA · Services d’addictologie · Médecins · Psychologues',
    },
    {
      id: 'france-travail',
      name: 'France Travail',
      role: 'Mobiliser les dispositifs de formation, d’aide à l’embauche et de sécurisation du retour à l’emploi.',
      escaleLink:
        'L’Escale complète l’action du service public de l’emploi par une préparation renforcée et un tutorat rapproché en entreprise.',
      examples: 'Conseillers dédiés · Formations préalables · Aides au recrutement',
    },
    {
      id: 'interim',
      name: 'Agences d’intérim',
      role: 'Offrir des passerelles progressives vers l’emploi et des missions adaptées au rythme de chacun.',
      escaleLink:
        'L’Escale coordonne les premières prises de poste avec les agences partenaires pour consolider la reprise d’activité.',
      examples: 'Agences d’intérim · Entreprises de travail temporaire d’insertion',
    },
    {
      id: 'reinsertion',
      name: 'Acteurs de la réinsertion',
      role: 'Accompagner la stabilité sociale, le logement, les démarches administratives et le suivi post-détention.',
      escaleLink:
        'L’Escale articule l’insertion professionnelle avec les démarches sociales pour garantir une stabilité globale durable.',
      examples: 'SPIP · Associations socio-judiciaires · Travailleurs sociaux · CHRS',
    },
  ],
  en: [
    {
      id: 'entreprises',
      name: 'Partner companies',
      role: 'Recruit and retain motivated staff for high-demand roles and concrete operational needs.',
      escaleLink:
        'L’Escale provides a supported recruitment service with a dedicated liaison and ongoing follow-up to ease workplace onboarding.',
      examples: 'Local SMEs · Manufacturing · Logistics · Construction · Services',
    },
    {
      id: 'addicto',
      name: 'Care & addiction centers',
      role: 'Deliver adapted medical and addiction treatment to individuals who need clinical support.',
      escaleLink:
        'L’Escale never replaces these clinicians: we handle referrals and coordinate between medical care and employment.',
      examples: 'CSAPA centers · Addiction clinics · Physicians · Psychologists',
    },
    {
      id: 'france-travail',
      name: 'France Travail (Public Employment)',
      role: 'Leverage training schemes, hiring incentives, and pathways back into sustainable employment.',
      escaleLink:
        'L’Escale complements public employment services with intensive job readiness and close workplace mentoring.',
      examples: 'Dedicated advisors · Pre-hire training · Hiring support grants',
    },
    {
      id: 'interim',
      name: 'Temporary staffing agencies',
      role: 'Provide progressive bridges into work and assignments tailored to each person’s pace.',
      escaleLink:
        'L’Escale coordinates initial placements with partner agencies to solidify the return to working life.',
      examples: 'Staffing agencies · Social integration temporary work companies',
    },
    {
      id: 'reinsertion',
      name: 'Reintegration stakeholders',
      role: 'Support social stability, housing, administrative procedures, and post-detention follow-up.',
      escaleLink:
        'L’Escale aligns employment integration with social support to secure lasting overall stability.',
      examples: 'Probation services (SPIP) · Socio-judicial nonprofits · Social workers · CHRS',
    },
  ],
};

const VALUES_INTRO_BY_LANG: Record<Language, { vocation: string; preamble: string }> = {
  fr: {
    vocation:
      'Notre entreprise a pour vocation d’accompagner les personnes sortant de détention et présentant des conduites addictives, pour les aider à reconstruire leur parcours de vie, retrouver leur autonomie et favoriser leur réinsertion sociale et professionnelle.',
    preamble:
      'Pour concrétiser cette vocation et garantir un accompagnement cohérent, humain et de qualité, notre entreprise s’appuie sur sept valeurs fondamentales. Elles constituent le socle de notre identité, guident nos actions au quotidien et orientent nos relations avec les bénéficiaires comme avec nos partenaires.',
  },
  en: {
    vocation:
      'Our enterprise exists to support people leaving detention who face addictive behaviors—helping them rebuild their life path, regain independence, and achieve lasting social and professional reintegration.',
    preamble:
      'To fulfill this mission and deliver consistent, humane, high-quality support, our organization is built on seven core values. They form the foundation of our identity, guide our daily actions, and shape our relationships with both beneficiaries and partners.',
  },
};

const VALUES_LIST_BY_LANG: Record<Language, ValueItem[]> = {
  fr: [
    {
      id: 'bienveillance',
      title: 'Bienveillance',
      description:
        'Accueillir chaque bénéficiaire avec écoute, empathie et respect, sans jugement sur son passé judiciaire ou ses difficultés liées aux addictions.',
      iconName: 'heart',
    },
    {
      id: 'determination',
      title: 'Détermination',
      description:
        'Mobiliser nos compétences professionnelles et notre engagement pour accompagner chaque personne dans son parcours de soins et de réinsertion.',
      iconName: 'fist',
    },
    {
      id: 'positivite',
      title: 'Positivité',
      description:
        'Encourager chaque bénéficiaire à croire en ses capacités, à valoriser ses progrès et à envisager de nouvelles perspectives.',
      iconName: 'smile',
    },
    {
      id: 'esprit-equipe',
      title: 'Esprit d’équipe',
      description:
        'Favoriser la coordination entre les professionnels de santé, les travailleurs sociaux, les conseillers en insertion et les partenaires de l’emploi.',
      iconName: 'team',
    },
    {
      id: 'solidarite',
      title: 'Solidarité',
      description:
        'Créer un environnement d’entraide et de soutien pour lutter contre l’isolement et faciliter la reconstruction du lien social.',
      iconName: 'handshake',
    },
    {
      id: 'responsabilite',
      title: 'Responsabilité',
      description:
        'Garantir un accompagnement professionnel, éthique et sécurisé, tout en encourageant les bénéficiaires à devenir acteurs de leur parcours.',
      iconName: 'shield',
    },
    {
      id: 'progres',
      title: 'Progrès',
      description:
        'Accompagner l’évolution de chaque personne, valoriser les petites victoires et favoriser une amélioration continue de nos pratiques.',
      iconName: 'progress',
    },
  ],
  en: [
    {
      id: 'bienveillance',
      title: 'Benevolence',
      description:
        'Welcoming every person with active listening, empathy, and respect—free of judgment regarding their legal history or struggles with addiction.',
      iconName: 'heart',
    },
    {
      id: 'determination',
      title: 'Determination',
      description:
        'Mobilizing our professional expertise and commitment to stand beside each individual throughout their care and reintegration journey.',
      iconName: 'fist',
    },
    {
      id: 'positivite',
      title: 'Positivity',
      description:
        'Encouraging every beneficiary to believe in their strengths, recognize every step forward, and envision fresh opportunities.',
      iconName: 'smile',
    },
    {
      id: 'esprit-equipe',
      title: 'Team Spirit',
      description:
        'Fostering seamless coordination among healthcare professionals, social workers, employment advisors, and hiring partners.',
      iconName: 'team',
    },
    {
      id: 'solidarite',
      title: 'Solidarity',
      description:
        'Building an environment of mutual support to combat isolation and help restore lasting social ties.',
      iconName: 'handshake',
    },
    {
      id: 'responsabilite',
      title: 'Responsibility',
      description:
        'Guaranteeing ethical, structured, and safe guidance while empowering each person to take ownership of their own journey.',
      iconName: 'shield',
    },
    {
      id: 'progres',
      title: 'Progress',
      description:
        'Supporting each individual’s growth, celebrating small victories, and continuously improving our practices.',
      iconName: 'progress',
    },
  ],
};

export const TEAM_MEMBERS = TEAM_MEMBERS_BY_LANG.fr;
export const HERO_METRICS = HERO_METRICS_BY_LANG.fr;
export const KEY_FIGURES = KEY_FIGURES_BY_LANG.fr;
export const PATHWAY_STEPS = PATHWAY_STEPS_BY_LANG.fr;
export const PARTNER_ECOSYSTEMS = PARTNER_ECOSYSTEMS_BY_LANG.fr;
export const VALUES_INTRO = VALUES_INTRO_BY_LANG.fr;
export const VALUES_LIST = VALUES_LIST_BY_LANG.fr;

export function getEscaleData(lang: Language) {
  return {
    teamMembers: TEAM_MEMBERS_BY_LANG[lang],
    heroMetrics: HERO_METRICS_BY_LANG[lang],
    keyFigures: KEY_FIGURES_BY_LANG[lang],
    pathwaySteps: PATHWAY_STEPS_BY_LANG[lang],
    partnerEcosystems: PARTNER_ECOSYSTEMS_BY_LANG[lang],
    valuesIntro: VALUES_INTRO_BY_LANG[lang],
    valuesList: VALUES_LIST_BY_LANG[lang],
  };
}
