// Données reprises de l'app d'origine.

export const AFFIRMATIONS = [
  'Je suis fière de chaque pas que je fais vers moi-même.',
  'Mon corps est mon allié, je le traite avec douceur et respect.',
  'Je mérite de prendre du temps pour moi.',
  'Je suis exactement là où je dois être aujourd’hui.',
  'Chaque jour, je deviens plus forte, dans mon corps et dans ma tête.',
  'J’avance à mon rythme, et c’est très bien comme ça.',
  'Je choisis la régularité plutôt que la perfection.',
  'Mon corps est capable de choses formidables.',
  'Je me parle avec la même bienveillance que j’offre à une amie.',
  'Je célèbre mes petites victoires.',
  'Je suis patiente, et mes efforts portent leurs fruits.',
  'J’écoute mon corps et je lui donne ce dont il a besoin.',
  'Je deviens la meilleure version de moi-même.',
  'Je me sens légère, confiante et pleine d’énergie.',
  'Je suis assez, aujourd’hui comme hier.',
  'Je respire profondément et je laisse partir les tensions.',
  'Je suis reconnaissante pour tout ce que mon corps me permet de vivre.',
  'Je m’autorise à apprendre, à trébucher et à grandir.',
  'Je suis fière de ma détermination.',
  'Je rayonne de l’intérieur.',
  'La force me va bien, à la salle comme ailleurs.',
]

export const MEASUREMENT_FIELDS = [
  {
    key: 'hips',
    label: 'Hanches / Fessiers',
    unit: 'cm',
  },
  {
    key: 'waist',
    label: 'Tour de taille',
    unit: 'cm',
  },
  {
    key: 'weight',
    label: 'Poids',
    unit: 'kg',
  },
  {
    key: 'thighs',
    label: 'Cuisses',
    unit: 'cm',
  },
  {
    key: 'arms',
    label: 'Bras',
    unit: 'cm',
  },
  {
    key: 'chest',
    label: 'Poitrine',
    unit: 'cm',
  },
] as const

export const EXERCISE_FILTERS = [
  {
    id: 'all',
    label: 'Tous',
  },
  {
    id: 'favs',
    label: '⭐ Favoris',
  },
  {
    id: 'lower-body',
    label: 'Bas du corps',
  },
  {
    id: 'back',
    label: 'Dos',
  },
  {
    id: 'pecs',
    label: 'Pecs',
  },
  {
    id: 'arms',
    label: 'Bras & Épaules',
  },
  {
    id: 'abs',
    label: 'Abdos',
  },
  {
    id: 'cardio',
    label: 'Cardio',
  },
] as const

export const DEFAULT_OBJECTIVES = [
  {
    id: 'obj-1',
    label: 'Réaliser mes 3 séances complètes de la semaine',
    completed: false,
  },
  {
    id: 'obj-2',
    label: 'Augmenter ma charge sur 1 exercice bas du corps',
    completed: false,
  },
  {
    id: 'obj-3',
    label: 'Valider mon finisher cardio ou abdos en fin de séance',
    completed: false,
  },
] as const
