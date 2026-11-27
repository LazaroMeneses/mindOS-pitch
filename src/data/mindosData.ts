export type FeatureStage = 'core' | 'ai-roadmap';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  stage: FeatureStage;
  stageLabel: string;
  detailNote: string;
  icon: 'zap' | 'folder' | 'history' | 'search' | 'git-branch';
  featured?: boolean;
}

export interface ProblemItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: 'layers' | 'clock' | 'folder-x';
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  caption: string;
  stageNote: string;
  icon: 'pen-line' | 'network' | 'compass';
}

export const NAV_LINKS = [
  { label: 'Problema', href: '#problema' },
  { label: 'Solución', href: '#solucion' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Cómo funciona', href: '#como-funciona' },
] as const;

export const HERO_PILLARS = [
  {
    title: 'Captura sin fricción',
    description: 'Guarda ideas, citas y notas de reunión en segundos.',
  },
  {
    title: 'Estructura flexible',
    description: 'Colecciones y vínculos en lugar de carpetas rígidas.',
  },
  {
    title: 'Memoria con contexto',
    description: 'Recupera aprendizajes relevantes al tomar decisiones.',
  },
] as const;

export const PROBLEM_ITEMS: ProblemItem[] = [
  {
    id: 'dispersa',
    number: '01',
    title: 'Información dispersa',
    description:
      'Ideas repartidas entre chats contigo mismo, notas sueltas, documentos y marcadores que rara vez vuelven a cruzarse.',
    detail: 'Múltiples herramientas sin un centro común',
    icon: 'layers',
  },
  {
    id: 'olvidadas',
    number: '02',
    title: 'Ideas olvidadas',
    description:
      'Aprendizajes valiosos de lecturas, reuniones y conversaciones que desaparecen justo cuando podrían mejorar una decisión.',
    detail: 'Acumular notas sin recuperarlas genera ruido',
    icon: 'clock',
  },
  {
    id: 'organizacion',
    number: '03',
    title: 'Organización insostenible',
    description:
      'Jerarquías rígidas de carpetas que exigen mantenimiento constante y terminan abandonadas tras unas semanas de uso.',
    detail: 'Sistemas frágiles frente al ritmo real de trabajo',
    icon: 'folder-x',
  },
];

export const SOLUTION_PILLARS = [
  {
    title: 'Un único punto de entrada',
    description:
      'Centraliza pensamientos, apuntes de reunión y lecturas en un entorno sereno, sin decidir estructuras complejas al instante.',
  },
  {
    title: 'Estructura que evoluciona contigo',
    description:
      'Combina colecciones ligeras, etiquetas y enlaces directos para reflejar cómo se relacionan tus proyectos y aprendizajes.',
  },
  {
    title: 'Recuperación guiada por contexto',
    description:
      'Diseñado para que tus notas pasadas reaparezcan con sentido en el momento en que escribes, investigas o decides.',
  },
] as const;

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: 'captura',
    title: 'Captura rápida',
    description:
      'Registra pensamientos, fragmentos de lectura y acuerdos en segundos desde una entrada inmediata diseñada para no cortar tu concentración.',
    stage: 'core',
    stageLabel: 'Base del sistema',
    detailNote:
      'Diseñado para bandeja rápida web; captura móvil y extensión de navegador en hoja de ruta.',
    icon: 'zap',
    featured: true,
  },
  {
    id: 'organizacion',
    title: 'Organización flexible',
    description:
      'Agrupa notas mediante colecciones ligeras y etiquetas transversales sin forzar una misma idea dentro de una sola carpeta rígida.',
    stage: 'core',
    stageLabel: 'Base del sistema',
    detailNote:
      'Una nota puede convivir en varios contextos sin duplicar documentos.',
    icon: 'folder',
    featured: true,
  },
  {
    id: 'memoria',
    title: 'Memoria inteligente',
    description:
      'Asistencia discreta con IA para sintetizar notas extensas y traer de vuelta ideas previas cuando vuelven a ser pertinentes.',
    stage: 'ai-roadmap',
    stageLabel: 'En desarrollo · IA',
    detailNote:
      'Capacidad planificada dentro del motor de IA de MindOS.',
    icon: 'history',
  },
  {
    id: 'busqueda',
    title: 'Búsqueda contextual',
    description:
      'Encuentra conocimiento por intención y relación temática, incluso cuando no recuerdas el título exacto con el que lo guardaste.',
    stage: 'ai-roadmap',
    stageLabel: 'En desarrollo · IA',
    detailNote:
      'Búsqueda semántica orientada a significado y contexto personal.',
    icon: 'search',
  },
  {
    id: 'conexiones',
    title: 'Conexiones entre ideas',
    description:
      'Construye una red comprensible de notas enlazadas para descubrir patrones entre lecturas, proyectos y decisiones pasadas.',
    stage: 'ai-roadmap',
    stageLabel: 'Vínculos · IA en desarrollo',
    detailNote:
      'Enlaces directos entre notas junto con sugerencias semánticas planificadas.',
    icon: 'git-branch',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Captura al instante',
    description:
      'Anota una idea, una cita o un punto clave de reunión en segundos dentro de tu bandeja rápida, sin fricción ni formularios largos.',
    caption: 'Bandeja rápida · Entrada inmediata',
    stageNote: 'Base del flujo diario',
    icon: 'pen-line',
  },
  {
    number: '02',
    title: 'Organiza y conecta',
    description:
      'Ubica tus notas en colecciones ligeras y enlaza conceptos afines para transformar apuntes aislados en criterio reutilizable.',
    caption: 'Colecciones · Vínculos entre notas',
    stageNote: 'Sugerencias automáticas con IA en desarrollo',
    icon: 'network',
  },
  {
    number: '03',
    title: 'Recupera con contexto',
    description:
      'Accede exactamente a lo que aprendiste semanas o meses atrás mediante búsqueda contextual cuando necesites escribir o decidir.',
    caption: 'Búsqueda · Memoria contextual',
    stageNote: 'Recuperación semántica con IA en desarrollo',
    icon: 'compass',
  },
];
