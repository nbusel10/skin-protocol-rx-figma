import { PRODUCTS, PROTECT_GUIDANCE, type Product, type SkinType } from '../data'

export type QuizSkinType = Exclude<SkinType, 'Sensitive'>
export const QUIZ_SKIN_TYPES: QuizSkinType[] = ['Combination', 'Dry', 'Normal', 'Oily']

export type QuizConcern =
  | 'Fine Lines & Firmness'
  | 'Aging'
  | 'Dark Spots & Uneven Skin Tone'
  | 'Dullness'
  | 'Large Pores'
  | 'Dryness'
  | 'Acne'
  | 'Oily Skin'

export const QUIZ_CONCERNS: QuizConcern[] = [
  'Fine Lines & Firmness',
  'Aging',
  'Dark Spots & Uneven Skin Tone',
  'Dullness',
  'Large Pores',
  'Dryness',
  'Acne',
  'Oily Skin',
]

/** How often skin stings, burns, or turns red from new products or weather. */
export type Reactivity = 'never' | 'rarely' | 'sometimes' | 'often'
export const REACTIVITY_OPTIONS: { value: Reactivity; label: string }[] = [
  { value: 'never', label: 'Never' },
  { value: 'rarely', label: 'Rarely' },
  { value: 'sometimes', label: 'Sometimes' },
  { value: 'often', label: 'Often' },
]

export type StepsPreference = 'minimal' | 'moderate' | 'complete'

export type SerumKey = 'peptide' | 'c' | 'bakuchiol' | 'ha' | 'elixir' | 'matrix'
export type BonusKind = 'eye' | 'oil' | 'tripleglow' | 'pamper'

export type FunQuestionId = 'upgrade' | 'mood' | 'vibe' | 'extra'

export interface FunOption {
  /** Unique across every fun question so an answer identifies its question. */
  value: string
  label: string
  serum?: SerumKey
  bonus?: BonusKind
}

export interface FunQuestion {
  id: FunQuestionId
  title: string
  options: FunOption[]
}

export const FUN_QUESTIONS: FunQuestion[] = [
  {
    id: 'upgrade',
    title: 'If your skin could ask for one little upgrade, what would it choose?',
    options: [
      { value: 'upgrade-glow', label: 'A little more glow', serum: 'ha' },
      { value: 'upgrade-smooth', label: 'Softer-looking fine lines and wrinkles', serum: 'peptide' },
      { value: 'upgrade-firm', label: 'A firmer, more lifted look', serum: 'peptide' },
      { value: 'upgrade-hydration', label: 'Extra hydration', serum: 'elixir' },
      { value: 'upgrade-calm', label: 'A calmer complexion', serum: 'matrix' },
      { value: 'upgrade-pores', label: 'Clearer-looking pores', serum: 'bakuchiol' },
    ],
  },
  {
    id: 'mood',
    title: 'If your skin had a mood today, what would it be?',
    options: [
      { value: 'mood-glowing', label: 'Glowing', serum: 'ha' },
      { value: 'mood-thirsty', label: 'Thirsty', serum: 'elixir' },
      { value: 'mood-stressed', label: 'A little stressed', serum: 'matrix' },
      { value: 'mood-balanced', label: 'Feeling balanced', serum: 'peptide' },
      { value: 'mood-reset', label: 'Ready for a reset', serum: 'bakuchiol', bonus: 'tripleglow' },
    ],
  },
  {
    id: 'vibe',
    title: 'What is your ideal skincare routine vibe?',
    options: [
      { value: 'vibe-quick', label: 'A quick and easy reset' },
      { value: 'vibe-ritual', label: 'A calming nighttime ritual', serum: 'bakuchiol', bonus: 'oil' },
      { value: 'vibe-pamper', label: 'A few extra minutes of pampering', bonus: 'pamper' },
    ],
  },
  {
    id: 'extra',
    title: 'If you had an extra five minutes for your skin, what would you reach for?',
    options: [
      { value: 'extra-mask', label: 'A soothing mask', serum: 'matrix' },
      { value: 'extra-massage', label: 'A face massage', bonus: 'oil' },
      { value: 'extra-hydration', label: 'An extra layer of hydration', serum: 'elixir' },
      { value: 'extra-glow', label: 'A little glow boost', serum: 'c' },
    ],
  },
]

export const DEFAULT_FUN_QUESTION: FunQuestionId = 'upgrade'

export function funQuestionById(id: FunQuestionId): FunQuestion {
  return FUN_QUESTIONS.find(q => q.id === id) ?? FUN_QUESTIONS[0]
}

export function funOption(value: string | undefined): FunOption | undefined {
  if (!value) return undefined
  for (const q of FUN_QUESTIONS) {
    const option = q.options.find(o => o.value === value)
    if (option) return option
  }
  return undefined
}

/** Resolve selected Q5 values to options (unknown values skipped). */
export function funOptions(values: string[] | undefined): FunOption[] {
  if (!values?.length) return []
  return values.flatMap(value => {
    const option = funOption(value)
    return option ? [option] : []
  })
}

/** Spoken list for results copy, e.g. "A, B, and C". */
export function formatFunAnswerLabels(values: string[] | undefined): string {
  const labels = funOptions(values).map(option => option.label)
  if (labels.length <= 1) return labels[0] ?? ''
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`
  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`
}

export interface ProtocolAnswers {
  skinType: QuizSkinType
  /** Empty when the user answered "No specific concerns". */
  concerns: QuizConcern[]
  reactivity: Reactivity
  stepsPreference: StepsPreference
  /** One or more Q5 upgrade / fun picks. */
  funAnswers?: string[]
}

export interface ProtocolRecommendation {
  products: Product[]
  weekly: Product | null
  /** Highest-scoring serum (Brighten & Glow C when C wins). */
  serum: Product
  /** Best-scoring serum other than the one in the routine or offered. */
  alternative: Product | null
  /** Other daily cleanser when it scored but lost; never part of the routine total. */
  cleanserAlternative: Product | null
  /** Holy Grail when allowed but not in the routine; never part of the routine total. */
  oilAlternative: Product | null
  /** Extra suggestion driven by the fun question; never part of the routine total. */
  bonus: Product | null
  /** Calming serum that took the toner's place on an "often" Essentials routine. */
  tonerSwap: Product | null
  tonerOmitted: boolean
}

export type RoutineLine =
  | { kind: 'product'; product: Product }
  | { kind: 'protect'; label: string; description: string; note: string }

export interface SplitRoutine {
  morning: RoutineLine[]
  evening: RoutineLine[]
}

export type RoutinePeriod = 'am' | 'pm' | 'both'

export interface RoutineEntry {
  product: Product
  period: RoutinePeriod
}

const IDS = {
  chamomile: 'clarifying-cleanser',
  gel: 'clarifying-gel-cleanser',
  tripleglow: 'tripleglow-exfoliating-cleanser',
  toner: 'rosewater-niacinamide-toner',
  c20: 'brighten-glow-c-20',
  ha: 'hyaluronic-acid-serum',
  matrix: 'matrix-serum',
  peptide: 'amino-acid-serum',
  elixir: 'beauty-elixir-serum',
  bakuchiol: 'bakuchiol-renewal-serum',
  cloud: 'hydration-cloud-cream',
  rich: 'rich-barrier-cream',
  eye: 'eye-cream',
  oil: 'the-holy-grail',
} as const

/** Client serum guide: per concern, serums in priority order. */
export const SERUM_RANKINGS: Record<QuizConcern, SerumKey[]> = {
  'Fine Lines & Firmness': ['peptide', 'ha', 'bakuchiol', 'elixir'],
  Aging: ['peptide', 'c', 'bakuchiol', 'matrix'],
  'Dark Spots & Uneven Skin Tone': ['c', 'matrix', 'bakuchiol'],
  Dullness: ['ha', 'c', 'bakuchiol'],
  'Large Pores': ['bakuchiol', 'peptide', 'c', 'elixir', 'matrix'],
  Dryness: ['elixir', 'ha', 'peptide', 'matrix'],
  Acne: ['c', 'elixir', 'bakuchiol', 'peptide'],
  'Oily Skin': ['matrix', 'bakuchiol', 'elixir'],
}

export type CleanserKey = 'chamomile' | 'gel'

/**
 * Client cleanser guide: daily picks only (Chamomile / Daily Refining Gel).
 * Dullness and Dark Spots score daily by skin type instead of a fixed list.
 */
export const CLEANSER_RANKINGS: Record<QuizConcern, CleanserKey[]> = {
  Acne: ['gel', 'chamomile'],
  'Oily Skin': ['gel'],
  'Large Pores': ['gel'],
  Dryness: ['chamomile', 'gel'],
  Dullness: [],
  'Dark Spots & Uneven Skin Tone': [],
  'Fine Lines & Firmness': ['chamomile', 'gel'],
  Aging: ['chamomile', 'gel'],
}

const CLEANSER_RANK_POINTS = [3, 1]
const DULL_DAILY_POINTS = 3
const CLEANSER_ORDER: CleanserKey[] = ['chamomile', 'gel']
const SKIN_TYPE_DAILY_CONCERNS: QuizConcern[] = ['Dullness', 'Dark Spots & Uneven Skin Tone']

/** #1 outweighs stacked #2s so dedicated concern winners beat generalists. */
const RANK_POINTS = [5, 2, 2, 1, 1]
const SKIN_TYPE_NUDGES: Partial<Record<QuizSkinType, Partial<Record<SerumKey, number>>>> = {
  Dry: { elixir: 2, ha: 2 },
  Oily: { matrix: 3 },
}
const REACTIVITY_NUDGES: Partial<Record<Reactivity, Partial<Record<SerumKey, number>>>> = {
  often: { matrix: 3, elixir: 2 },
}
const FUN_NUDGE = 1
/** Extra points for each serum that is #1 for at least one selected concern. */
const OWN_CONCERN_BOOST = 2
const NO_CONCERN_FALLBACK: SerumKey = 'peptide'
const NO_CONCERN_POINTS = 1
/** Final tie-break when points and first-place rankings are equal. */
const SERUM_ORDER: SerumKey[] = ['peptide', 'c', 'bakuchiol', 'elixir', 'ha', 'matrix']
/** Concerns that strengthen Holy Grail on a Full routine (Acne / Oily Skin still block). */
const OIL_SCORE_CONCERNS: QuizConcern[] = [
  'Dryness',
  'Fine Lines & Firmness',
  'Aging',
  'Dullness',
  'Dark Spots & Uneven Skin Tone',
]
const OIL_SIGNAL_POINTS = 2
/** Full routines that are not Acne/Oily always get oil; concerns add score for Also-consider logic. */
const OIL_FULL_BASE = 2

const SERUM_IDS: Record<Exclude<SerumKey, 'c'>, string> = {
  peptide: IDS.peptide,
  bakuchiol: IDS.bakuchiol,
  ha: IDS.ha,
  elixir: IDS.elixir,
  matrix: IDS.matrix,
}

/** Concerns that unlock TripleGlow as a weekly polish (never daily). Dryness alone does not. */
const WEEKLY_CONCERNS: QuizConcern[] = [
  'Fine Lines & Firmness',
  'Aging',
  'Dark Spots & Uneven Skin Tone',
  'Dullness',
  'Large Pores',
  'Acne',
  'Oily Skin',
]

function byId(id: string): Product {
  const product = PRODUCTS.find(p => p.id === id)
  if (!product) throw new Error(`Unknown protocol product: ${id}`)
  return product
}

function hasConcern(concerns: QuizConcern[], list: QuizConcern[]): boolean {
  return list.some(c => concerns.includes(c))
}

/** Sometimes or often reactive skin gets gentler picks. */
export function isReactive(answers: Pick<ProtocolAnswers, 'reactivity'>): boolean {
  return answers.reactivity === 'sometimes' || answers.reactivity === 'often'
}

export interface SerumScore {
  key: SerumKey
  points: number
  firsts: number
}

/** Every selected concern counts equally, so the order concerns are chosen in never matters. */
export function scoreSerums(answers: ProtocolAnswers): SerumScore[] {
  const points = Object.fromEntries(SERUM_ORDER.map(k => [k, 0])) as Record<SerumKey, number>
  const firsts = Object.fromEntries(SERUM_ORDER.map(k => [k, 0])) as Record<SerumKey, number>

  const ownConcern = new Set<SerumKey>()
  for (const concern of answers.concerns) {
    SERUM_RANKINGS[concern].forEach((key, rank) => {
      points[key] += RANK_POINTS[rank] ?? 0
      if (rank === 0) {
        firsts[key] += 1
        ownConcern.add(key)
      }
    })
  }
  if (!answers.concerns.length) points[NO_CONCERN_FALLBACK] += NO_CONCERN_POINTS

  for (const key of ownConcern) points[key] += OWN_CONCERN_BOOST

  const nudges = [SKIN_TYPE_NUDGES[answers.skinType], REACTIVITY_NUDGES[answers.reactivity]]
  for (const nudge of nudges) {
    for (const [key, value] of Object.entries(nudge ?? {})) points[key as SerumKey] += value ?? 0
  }
  for (const fun of funOptions(answers.funAnswers)) {
    if (fun.serum) points[fun.serum] += FUN_NUDGE
  }

  return SERUM_ORDER.map(key => ({ key, points: points[key], firsts: firsts[key] })).sort(
    (a, b) => b.points - a.points || b.firsts - a.firsts || SERUM_ORDER.indexOf(a.key) - SERUM_ORDER.indexOf(b.key),
  )
}

/** Sole Brighten & Glow C SKU (20%). Kept as a function for quiz session wiring. */
export function recommendedVitaminCId(_answers?: Pick<ProtocolAnswers, 'concerns' | 'reactivity'>): string {
  return IDS.c20
}

export function isVitaminC(product: Product): boolean {
  return product.id === IDS.c20
}

function serumProduct(key: SerumKey, _answers: ProtocolAnswers): Product {
  return byId(key === 'c' ? IDS.c20 : SERUM_IDS[key])
}

/**
 * Expected daily product count.
 * Essentials: cleanser + toner (or a calming serum on "often") + moisturizer.
 * Moderate adds one serum; "often" drops the toner. Complete adds eye cream and oil when scored in.
 */
export function protocolSize(answers: ProtocolAnswers): number {
  if (answers.stepsPreference === 'minimal') return 3
  let n = answers.reactivity === 'often' ? 3 : 4
  if (answers.stepsPreference === 'complete') {
    n += 1
    if (includesOil(answers)) n += 1
  }
  return n
}

function oilExcluded(answers: ProtocolAnswers): boolean {
  return hasConcern(answers.concerns, ['Acne', 'Oily Skin'])
}

/**
 * Holy Grail score. Blocked for Acne / Oily Skin.
 * Full routines get a base score (always included when allowed); concerns and Dry skin add more.
 * Non-Full paths can still score for Also consider.
 */
export function oilScore(answers: ProtocolAnswers): number {
  if (oilExcluded(answers)) return 0
  let score = 0
  if (answers.stepsPreference === 'complete') score += OIL_FULL_BASE
  for (const concern of OIL_SCORE_CONCERNS) {
    if (answers.concerns.includes(concern)) score += OIL_SIGNAL_POINTS
  }
  if (answers.skinType === 'Dry') score += OIL_SIGNAL_POINTS
  return score
}

function includesOil(answers: ProtocolAnswers): boolean {
  return answers.stepsPreference === 'complete' && oilScore(answers) > 0
}

/** Also consider oil whenever Acne/Oily do not block it and it is not already in the routine or bonus. */
function pickOilAlternative(answers: ProtocolAnswers, taken: Product[]): Product | null {
  if (oilExcluded(answers)) return null
  if (taken.some(p => p.id === IDS.oil)) return null
  return byId(IDS.oil)
}

function tripleGlowExcluded(answers: ProtocolAnswers): boolean {
  return answers.skinType === 'Dry' || isReactive(answers)
}

function cleanserProduct(key: CleanserKey): Product {
  return byId(key === 'gel' ? IDS.gel : IDS.chamomile)
}

/** Daily cleanser for Dullness / Dark Spots: gel for normal/oily/combination, Chamomile for dry. */
function dullnessDailyKey(skinType: QuizSkinType): CleanserKey {
  return skinType === 'Dry' ? 'chamomile' : 'gel'
}

export interface CleanserPick {
  cleanser: Product
  alternative: Product | null
}

/** Equal multi-concern scoring for daily Chamomile vs Daily Refining Gel; TripleGlow stays weekly-only. */
export function pickCleanser(answers: ProtocolAnswers): CleanserPick {
  const points = Object.fromEntries(CLEANSER_ORDER.map(k => [k, 0])) as Record<CleanserKey, number>

  for (const concern of answers.concerns) {
    if (SKIN_TYPE_DAILY_CONCERNS.includes(concern)) {
      points[dullnessDailyKey(answers.skinType)] += DULL_DAILY_POINTS
      continue
    }
    CLEANSER_RANKINGS[concern].forEach((key, rank) => {
      points[key] += CLEANSER_RANK_POINTS[rank] ?? 0
    })
  }

  if (!answers.concerns.length) {
    points[answers.skinType === 'Oily' ? 'gel' : 'chamomile'] += 1
  }

  let winner: CleanserKey =
    points.gel > points.chamomile
      ? 'gel'
      : points.chamomile > points.gel
        ? 'chamomile'
        : answers.skinType === 'Oily'
          ? 'gel'
          : 'chamomile'

  // PDF team rule: dry or sensitive skin stays on Chamomile daily.
  if (answers.skinType === 'Dry' || isReactive(answers)) winner = 'chamomile'

  const other: CleanserKey = winner === 'chamomile' ? 'gel' : 'chamomile'
  return {
    cleanser: cleanserProduct(winner),
    alternative: points[other] > 0 ? cleanserProduct(other) : null,
  }
}

function pickMoisturizer(answers: ProtocolAnswers): Product {
  if (answers.skinType === 'Dry' || answers.concerns.includes('Dryness')) return byId(IDS.rich)
  return byId(IDS.cloud)
}

function pickWeekly(answers: ProtocolAnswers): Product | null {
  if (answers.stepsPreference !== 'complete' || tripleGlowExcluded(answers)) return null
  if (!hasConcern(answers.concerns, WEEKLY_CONCERNS)) return null
  return byId(IDS.tripleglow)
}

/**
 * Complementary cleanser for profiles that can exfoliate.
 * Not scored against the daily cleanser and never replaces it.
 */
export function recommendedExfoliatingCleanser(
  answers: Pick<ProtocolAnswers, 'skinType' | 'concerns' | 'reactivity'>,
): Product | null {
  if (tripleGlowExcluded(answers)) return null
  if (!hasConcern(answers.concerns, WEEKLY_CONCERNS)) return null
  return byId(IDS.tripleglow)
}

function bonusForKind(kind: BonusKind, answers: ProtocolAnswers, taken: Product[]): Product | null {
  const free = (id: string) => !taken.some(p => p.id === id)
  const oilOk = !oilExcluded(answers) && free(IDS.oil)
  if (kind === 'eye') return free(IDS.eye) ? byId(IDS.eye) : null
  if (kind === 'oil') return oilOk ? byId(IDS.oil) : null
  if (kind === 'tripleglow') return !tripleGlowExcluded(answers) && free(IDS.tripleglow) ? byId(IDS.tripleglow) : null
  if (free(IDS.eye)) return byId(IDS.eye)
  return oilOk ? byId(IDS.oil) : null
}

function pickBonus(answers: ProtocolAnswers, taken: Product[]): Product | null {
  for (const fun of funOptions(answers.funAnswers)) {
    if (!fun.bonus) continue
    const product = bonusForKind(fun.bonus, answers, taken)
    if (product) return product
  }
  return null
}

/** Application order: Cleanse → Tone → Treat → Eye Care → Moisturize → Nourish */
function displayOrder(products: Product[]): Product[] {
  return [...products].sort((a, b) => a.protocolStep - b.protocolStep || a.name.localeCompare(b.name))
}

export function isEveningOnlySerum(product: Product): boolean {
  return product.id === IDS.bakuchiol
}

export function buildProtocol(answers: ProtocolAnswers): ProtocolRecommendation {
  const scores = scoreSerums(answers)
  const serum = serumProduct(scores[0].key, answers)
  const often = answers.reactivity === 'often'
  const cleanserPick = pickCleanser(answers)

  const picked: Product[] = [cleanserPick.cleanser]
  let tonerSwap: Product | null = null
  let shownKey = scores[0].key

  if (!often) picked.push(byId(IDS.toner))
  if (answers.stepsPreference === 'minimal') {
    if (often) {
      shownKey = scores.find(s => s.key === 'elixir' || s.key === 'matrix')!.key
      tonerSwap = serumProduct(shownKey, answers)
      picked.push(tonerSwap)
    }
  } else {
    picked.push(serum)
  }
  picked.push(pickMoisturizer(answers))
  if (answers.stepsPreference === 'complete') picked.push(byId(IDS.eye))
  if (includesOil(answers)) picked.push(byId(IDS.oil))

  const runnerUp = scores.find(s => s.key !== shownKey && s.points > 0)
  const weekly = pickWeekly(answers)
  const products = displayOrder(picked)
  const withWeekly = weekly ? [...products, weekly] : products
  const bonus = pickBonus(answers, withWeekly)

  return {
    products,
    weekly,
    serum,
    alternative: runnerUp ? serumProduct(runnerUp.key, answers) : null,
    cleanserAlternative: cleanserPick.alternative,
    oilAlternative: pickOilAlternative(answers, bonus ? [...withWeekly, bonus] : withWeekly),
    bonus,
    tonerSwap,
    tonerOmitted: often,
  }
}

/** Serum an Essentials result can opt into. Null when a serum is already in the routine. */
export function optionalTreat(answers: ProtocolAnswers): Product | null {
  if (answers.stepsPreference !== 'minimal' || answers.reactivity === 'often') return null
  return serumProduct(scoreSerums(answers)[0].key, answers)
}

/**
 * Split recommended products into morning and evening application order.
 * Bakuchiol is evening-only; Protect guidance always closes the morning list.
 */
export function splitRoutine(products: Product[]): SplitRoutine {
  const byStep = (step: number) => products.filter(p => p.protocolStep === step)
  const cleanser = byStep(1)[0]
  const toner = byStep(2)[0]
  const treat = byStep(3)[0]
  const eye = byStep(4)[0]
  const moisturizer = byStep(5)[0]
  const oil = byStep(6)[0]

  const line = (product: Product | undefined): RoutineLine | null =>
    product ? { kind: 'product', product } : null

  const morningTreat = treat && !isEveningOnlySerum(treat) ? treat : undefined
  const eveningTreat = treat

  const morning: RoutineLine[] = [
    line(cleanser),
    line(toner),
    line(morningTreat),
    line(eye),
    line(moisturizer),
    {
      kind: 'protect',
      label: PROTECT_GUIDANCE.label,
      description: PROTECT_GUIDANCE.description,
      note: PROTECT_GUIDANCE.note,
    },
  ].filter(Boolean) as RoutineLine[]

  const evening: RoutineLine[] = [
    line(cleanser),
    line(toner),
    line(eveningTreat),
    line(eye),
    line(moisturizer),
    line(oil),
  ].filter(Boolean) as RoutineLine[]

  return { morning, evening }
}

/**
 * One entry per product, tagged with when it is applied.
 * Derived from splitRoutine so the two views can never disagree.
 */
export function routineEntries(products: Product[]): RoutineEntry[] {
  const { morning, evening } = splitRoutine(products)
  const productIds = (lines: RoutineLine[]) =>
    new Set(lines.flatMap(l => (l.kind === 'product' ? [l.product.id] : [])))
  const amIds = productIds(morning)
  const pmIds = productIds(evening)

  return products.map(product => {
    const am = amIds.has(product.id)
    const pm = pmIds.has(product.id)
    return { product, period: am && pm ? 'both' : am ? 'am' : 'pm' }
  })
}

export function routinePeriodLabel(period: RoutinePeriod): string {
  if (period === 'both') return 'AM & PM'
  return period === 'am' ? 'AM only' : 'PM only'
}
