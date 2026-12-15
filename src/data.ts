export type SkinType = 'Combination' | 'Dry' | 'Normal' | 'Oily' | 'Sensitive'
export type SkinConcern =
  | 'Acne'
  | 'Aging'
  | 'Brightening'
  | 'Dry Skin'
  | 'Eye Area'
  | 'Hyperpigmentation'
  | 'Large Pores'
  | 'Preventative'
  | 'Redness'
  | 'Sun Damage'

export type ProductCategory =
  | 'Cleansers'
  | 'Toners'
  | 'Moisturizers'
  | 'Eye Care'
  | 'Serums'
  | 'Facial Oils'
  | 'Sets'

export type ProtocolStepName =
  | 'Cleanse'
  | 'Tone'
  | 'Treat'
  | 'Eye Care'
  | 'Moisturize'
  | 'Nourish'
  | 'Protect'

/** Product-backed protocol steps (Protect is guidance-only, step 7). */
export type ProductProtocolStep = 1 | 2 | 3 | 4 | 5 | 6

export interface Product {
  id: string
  name: string
  tagline: string
  /** Plain-language "what this is good for" line for cards and the education guide. */
  goodFor: string
  /** Decision help: when to pick this product over others in the same step. */
  chooseIf: string
  /** Optional frequency, timing, or pairing guidance shown alongside goodFor. */
  usageNote?: string
  price: number
  size: string
  /** Protocol application order: 1 Cleanse → 6 Nourish (Protect is guidance-only) */
  protocolStep: ProductProtocolStep
  /** Catalog products sold together in this set. Sets are not a single protocol step. */
  includes?: string[]
  categories: ProductCategory[]
  skinTypes: SkinType[]
  concerns: SkinConcern[]
  badges: string[]
  rating: number
  reviews: number
  image: string
  description: string
  benefits: string[]
  howToUse: string
  keyIngredients: { name: string; benefit: string }[]
  fullIngredients: string[]
}

export const PROTOCOL_STEP_META: {
  step: 1 | 2 | 3 | 4 | 5 | 6 | 7
  name: ProtocolStepName
  description: string
  /** When false, step is educational only (no SKU in catalog). */
  productBacked?: boolean
}[] = [
  { step: 1, name: 'Cleanse', description: 'Choose one cleanser for daily cleansing' },
  { step: 2, name: 'Tone', description: 'Balance and prime after cleansing' },
  { step: 3, name: 'Treat', description: 'Personalize with one serum for your concerns' },
  { step: 4, name: 'Eye Care', description: 'Optional — apply before moisturizer when selected' },
  { step: 5, name: 'Moisturize', description: 'Choose one moisturizer for your skin needs' },
  { step: 6, name: 'Nourish', description: 'Optional — facial oil after moisturizer when desired' },
  { step: 7, name: 'Protect', description: 'Morning — finish with broad-spectrum SPF 30+', productBacked: false },
]

export const PROTECT_GUIDANCE = {
  step: 7 as const,
  name: 'Protect' as const,
  label: 'Step 7 · Protect',
  description: 'Finish the morning routine with your favorite broad-spectrum SPF 30+ sunscreen.',
  note: '',
}

export function getProtocolStepLabel(step: ProductProtocolStep | 7): string {
  const meta = PROTOCOL_STEP_META.find(s => s.step === step)
  return meta ? `Step ${meta.step} · ${meta.name}` : `Step ${step}`
}

export function isSet(product: { includes?: readonly string[] }): boolean {
  return Boolean(product.includes?.length)
}

/** Shop and product eyebrow: a set is labeled as a set, not as one protocol step. */
export function productKicker(product: Product): string {
  return isSet(product) ? `Set of ${product.includes!.length}` : getProtocolStepLabel(product.protocolStep)
}

export function getProtocolStepFromParam(param: string): ProductProtocolStep | null {
  const raw = param.trim().toLowerCase()
  if (!raw) return null
  // Legacy URL aliases from the previous Repair / Restore naming
  if (raw === 'repair' || raw.replace(/[^a-z0-9]+/g, '') === 'repair') return 3
  if (raw === 'restore' || raw.replace(/[^a-z0-9]+/g, '') === 'restore') return 3
  const compact = raw.replace(/[^a-z0-9]+/g, '')
  const match = PROTOCOL_STEP_META.find(s => {
    if (s.productBacked === false) return false
    const name = s.name.toLowerCase()
    return (
      String(s.step) === raw ||
      name === raw ||
      name.replace(/[^a-z0-9]+/g, '') === compact ||
      `step${s.step}${name}`.replace(/[^a-z0-9]+/g, '') === compact
    )
  })
  return match ? (match.step as ProductProtocolStep) : null
}

const ALL_SKIN: SkinType[] = ['Combination', 'Dry', 'Normal', 'Oily', 'Sensitive']
const ALL_CONCERNS: SkinConcern[] = [
  'Acne', 'Aging', 'Brightening', 'Dry Skin', 'Eye Area',
  'Hyperpigmentation', 'Large Pores', 'Preventative', 'Redness', 'Sun Damage',
]

export const PRODUCTS: Product[] = [
  {
    id: 'clarifying-cleanser',
    name: 'Chamomile Cream Cleanser',
    tagline: 'Gentle. Soothe. Balance.',
    goodFor: 'Cleanses and leaves skin feeling soft. A cream-texture option for skin that feels dry or needs a comforting cleanse.',
    chooseIf: 'Your skin feels dry, tight, or sensitive and you want a soft, moisturizing cream cleanse. Works for all skin types.',
    price: 36,
    size: '6.7 oz / 200 ml',
    protocolStep: 1,
    categories: ['Cleansers'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Best Seller', 'Sensitive Skin'],
    rating: 4.8,
    reviews: 214,
    image: '/chamomile-cream-cleanser.png',
    description: 'A gentle, restorative cleanser that purifies without stripping. Chamomile and rose water calm visible irritation while nourishing botanicals leave the skin soft, balanced, and refreshed.',
    benefits: [
      'Removes impurities without stripping',
      'Calms visible irritation with chamomile and rose water',
      'Leaves skin soft, balanced, and refreshed',
      'Gentle enough for sensitive skin, morning and evening',
    ],
    howToUse: 'Massage 1–2 pumps onto damp skin. Rinse with lukewarm water. Use morning and evening.',
    keyIngredients: [
      { name: 'Chamomile Flower Extract', benefit: 'Calms visible irritation and soothes skin' },
      { name: 'Rosa Damascena Flower Water', benefit: 'Hydrates and softens while cleansing' },
      { name: 'Jojoba Seed Oil', benefit: 'Conditions and balances without heaviness' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Sodium Cocoyl Isethionate', 'Glycerin', 'Decyl Glucoside',
      'Coco-Glucoside', 'Simmondsia Chinensis (Jojoba) Seed Oil', 'Cetearyl Olivate', 'Sorbitan Olivate',
      'Gluconolactone', 'Sodium Benzoate', 'Isoamyl Laurate',
      'Chamomilla Recutita (Matricaria) Flower Extract', 'Cetyl Alcohol', 'Sclerotium Gum',
      'Xanthan Gum', 'Sodium Phytate', 'Citric Acid',
    ],
  },
  {
    id: 'clarifying-gel-cleanser',
    name: 'Daily Refining Gel Cleanser',
    tagline: 'Clarify. Purify. Balance.',
    goodFor: 'Removes daily impurities with a refreshing gel texture while leaving skin feeling comfortable.',
    chooseIf: 'Your skin feels oily, combination, or normal and prefers a lighter gel cleanse that still leaves skin comfortable — not the first pick for very dry skin.',
    price: 36,
    size: '6.7 oz / 200 ml',
    protocolStep: 1,
    categories: ['Cleansers'],
    skinTypes: ['Combination', 'Normal', 'Oily', 'Sensitive'],
    concerns: ['Acne', 'Brightening', 'Large Pores', 'Preventative', 'Redness', 'Sun Damage'],
    badges: [],
    rating: 4.7,
    reviews: 98,
    image: '/clarifying-gel-cleanser.png',
    description: 'A luxurious gel cleanser that gently lifts impurities while preserving the skin’s essential moisture. Skin is left soft, balanced, and refreshed—beautifully clarified and perfectly primed for the treatments that follow.',
    benefits: [
      'Gently lifts impurities without over-drying',
      'Preserves essential moisture during cleansing',
      'Leaves skin soft, balanced, and primed for treatment',
      'Ideal daily gel cleanse for combination and oily skin',
    ],
    howToUse: 'Massage 1–2 pumps onto damp skin. Rinse with lukewarm water. Use morning and evening.',
    keyIngredients: [
      { name: 'Aloe Vera Leaf Juice', benefit: 'Soothes and helps preserve moisture' },
      { name: 'Rosa Damascena Flower Water', benefit: 'Refreshes and softens as it cleanses' },
      { name: 'Bamboo Extract', benefit: 'Botanical support for a refined, comfortable cleanse' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Aloe Barbadensis Leaf Juice', 'Glycerin', 'Coco Glucoside',
      'Coco Caprylate', 'Propanediol', 'Xanthan Gum', 'Gluconolactone', 'Sodium Benzoate',
      'Helianthus Annuus (Sunflower) Seed Oil & Bambusa Vulgaris Extract',
    ],
  },
  {
    id: 'tripleglow-exfoliating-cleanser',
    name: 'TripleGlow Exfoliating Cleanser',
    tagline: 'Polish. Renew. Illuminate.',
    goodFor: 'Helps exfoliate surface buildup for smoother texture and a brighter-looking complexion.',
    chooseIf: 'You want a weekly polish for dullness or rough texture — not your everyday cleanser. Pair it with the cream or gel cleanser on other days.',
    usageNote: 'Use 1–3 times weekly, as tolerated.',
    price: 40,
    size: '6.7 oz / 200 ml',
    protocolStep: 1,
    categories: ['Cleansers'],
    skinTypes: ['Combination', 'Dry', 'Normal', 'Oily'],
    concerns: ['Acne', 'Aging', 'Brightening', 'Hyperpigmentation', 'Large Pores', 'Preventative', 'Sun Damage'],
    badges: ['Professional Favorite'],
    rating: 4.8,
    reviews: 76,
    image: '/tripleglow-exfoliating-cleanser.png',
    description: 'A silky, multi-action cleanser designed to refine texture, brighten dullness, and gently resurface the skin. TripleGlow combines botanical waters, fruit enzymes, and fine plant exfoliants to sweep away impurities while maintaining essential moisture.',
    benefits: [
      'Refines texture and brightens dullness',
      'Fruit enzymes and plant powders gently resurface',
      'Maintains essential moisture while polishing',
      'Weekly ritual for elevated skin clarity',
    ],
    howToUse: 'Massage 1–2 pumps onto damp skin. Rinse with lukewarm water. Use 1 to 3 times per week, as tolerated. Apply SPF during the day.',
    keyIngredients: [
      { name: 'Glycolic Acid', benefit: 'Gently resurfaces for smoother-looking skin' },
      { name: 'Pumpkin Fruit Ferment', benefit: 'Supports gentle polish and renewal during cleansing' },
      { name: 'Fruit Enzyme Complex', benefit: 'Enzymatic exfoliation for a brighter-looking finish' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Aloe Barbadensis Leaf Juice', 'Decyl Glucoside', 'Glycolic Acid',
      'Coco-Glucoside', 'Glycerin', 'Lactobacillus/Pumpkin Fruit Ferment Filtrate', 'Panthenol',
      'Avena Sativa (Oat) Kernel Extract', 'Propanediol', 'Fruit Enzyme Complex PF',
      'Gluconolactone', 'Sodium Benzoate',
    ],
  },
  {
    id: 'rosewater-niacinamide-toner',
    name: 'Niacinamide Rosewater Restorative Toner',
    tagline: 'Balance. Glow. Refine.',
    goodFor: 'Adds hydration and supports the skin barrier and a more even-looking complexion.',
    chooseIf: 'You want a daily toner after cleansing for hydration, barrier support, and a more even-looking tone — a fit for every skin type.',
    price: 32,
    size: '4 oz / 120 ml',
    protocolStep: 2,
    categories: ['Toners'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Best Seller', 'Sensitive Skin'],
    rating: 4.8,
    reviews: 256,
    image: '/niacinamide-rosewater-toner.png',
    description: 'A restorative, skin-balancing toner infused with niacinamide and rosewater. Supports barrier function while enhancing clarity and natural radiance.',
    benefits: [
      'Balances and refreshes after cleansing',
      'Niacinamide supports even-looking tone and refined pores',
      'Rosewater soothes and hydrates',
      'Primes skin for serums and moisturizer',
    ],
    howToUse: 'After cleansing, apply to face and neck using hands or a cotton pad. Allow to absorb before applying serums or moisturizer. Use morning and evening.',
    keyIngredients: [
      { name: 'Niacinamide', benefit: 'Supports clarity, tone, and barrier function' },
      { name: 'Rosa Damascena Flower Water', benefit: 'Soothes and hydrates' },
      { name: 'Arginine', benefit: 'Supports skin comfort and resilience' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Glycerin', 'Niacinamide',
      'Gluconolactone', 'Sodium Benzoate', 'Arginine',
    ],
  },
  {
    id: 'brighten-glow-c-20',
    name: 'Brighten & Glow C Serum 20%',
    tagline: 'Brighten. Firm. Repair.',
    goodFor: 'A vitamin C serum for dullness and uneven-looking tone, with antioxidant support.',
    chooseIf: 'Dullness, dark spots, or uneven-looking tone is a main concern and you want daily brightening.',
    usageNote: 'Introduce gradually if new to vitamin C. Use SPF during the day.',
    price: 68,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ['Acne', 'Aging', 'Brightening', 'Hyperpigmentation', 'Large Pores', 'Preventative', 'Sun Damage'],
    badges: ['Professional Favorite'],
    rating: 4.9,
    reviews: 284,
    image: '/brighten-glow-c-serum-20.png',
    description: 'A concentrated 20% L-Ascorbic Acid serum designed to visibly brighten the complexion, refine skin texture, and support a more radiant, even-toned appearance. Crafted with precision for maximum potency and stability, it absorbs instantly to deliver a refined, revitalized glow.',
    benefits: [
      'Potent 20% L-Ascorbic Acid brightening',
      'Refines texture and supports even tone',
      'Antioxidant defense against environmental stressors',
      'Daily support for a more luminous complexion',
    ],
    howToUse: 'Apply 2–3 drops to clean skin in the morning and evening. Gently massage into the face, neck, and décolleté using upward motions. Follow with moisturizer. Use SPF during the day. Store in a cool, dry place away from direct sunlight. Introduce gradually if new to high-strength vitamin C.',
    keyIngredients: [
      { name: 'Ascorbic Acid 20%', benefit: 'Potent antioxidant that brightens and protects' },
      { name: 'Ferulic Acid', benefit: 'Stabilizes vitamin C and boosts efficacy' },
      { name: 'Coconut Fruit Ferment', benefit: 'Supports a balanced, conditioned finish' },
    ],
    fullIngredients: [
      'Distilled water', 'Ascorbic Acid', 'Glycerin', 'Ferulic Acid',
      'Lactobacillus Ferment & Lactobacillus & Cocos Nucifera (Coconut) Fruit Extract',
    ],
  },
  {
    id: 'hyaluronic-acid-serum',
    name: 'Hyaluronic Acid Serum',
    tagline: 'Hydrate. Plump. Preserve.',
    goodFor: 'Adds hydration for skin that feels dehydrated and helps it look temporarily plumper and smoother.',
    chooseIf: 'Dehydration is your main concern — skin that feels tight or looks dull from lack of water, not oil.',
    usageNote: 'Follow with moisturizer.',
    price: 48,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Best Seller', 'Sensitive Skin'],
    rating: 4.9,
    reviews: 398,
    image: '/hyaluronic-acid-serum.png',
    description: 'A lightweight, concentrated hydrating serum designed to instantly replenish moisture, plump the skin, and restore a healthy radiant glow. Formulated with multi-weight hyaluronic acid to help soften the appearance of fine lines while leaving the skin smooth, dewy, and refreshed without feeling heavy.',
    benefits: [
      'Instant multi-level hydration',
      'Plumps and softens the look of fine lines',
      'Lightweight and layerable',
      'Works for every skin type',
    ],
    howToUse: 'Apply 2–3 drops to clean skin in the morning and evening. Smooth over the face and neck until absorbed. Follow with moisturizer. Use SPF during the day.',
    keyIngredients: [
      { name: 'Sodium Hyaluronate', benefit: 'Multi-weight hydration that plumps and softens' },
      { name: 'Rosa Damascena Flower Water', benefit: 'Soothes while delivering moisture' },
      { name: 'Citrus Aurantium Flower Oil', benefit: 'Light botanical finish' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Sodium Hyaluronate', 'Citrus Aurantium Flower Oil',
      'Gluconolactone', 'Sodium Benzoate',
    ],
  },
  {
    id: 'matrix-serum',
    name: 'Matrix Serum',
    tagline: 'Strengthen. Renew. Brighten.',
    goodFor: 'Amino acid and humectant care for hydration, skin conditioning, and a smoother-looking surface.',
    chooseIf: 'You want everyday conditioning for texture and barrier comfort without a strong active like vitamin C or bakuchiol.',
    price: 68,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Sensitive Skin'],
    rating: 4.7,
    reviews: 64,
    image: '/matrix-serum.png',
    description: 'A concentrated amino acid serum featuring glycine, lysine, and proline to support a smoother, more resilient appearance. Powered by niacinamide and hyaluronic acid, it refines texture, replenishes hydration, and leaves skin looking supple, balanced, and visibly renewed.',
    benefits: [
      'Amino acids support a smoother, more resilient look',
      'Niacinamide refines texture and tone',
      'Hyaluronic acid replenishes hydration',
      'Lightweight daily barrier-support serum',
    ],
    howToUse: 'Apply 2–3 drops to clean skin morning and evening. Gently massage into the face, neck, and décolleté using upward motions. Follow with moisturizer and SPF during the daytime.',
    keyIngredients: [
      { name: 'Glycine, Lysine & Proline', benefit: 'Amino acids that support resilient-looking skin' },
      { name: 'Niacinamide', benefit: 'Refines texture and supports barrier function' },
      { name: 'Licorice Root Extract', benefit: 'Supports a more even-looking complexion' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Glycerin', 'Glycine', 'Lysine', 'Proline', 'Niacinamide',
      'Sodium Hyaluronate', 'Gluconolactone', 'Sodium Benzoate',
      'Glycyrrhiza Glabra (Licorice) Root Extract',
      'Citrus Aurantium Amara (Bitter Orange) Flower Oil',
    ],
  },
  {
    id: 'amino-acid-serum',
    name: 'Tri-peptide Complex Serum',
    tagline: 'Rebuild. Firm. Revitalize.',
    goodFor: 'Hydrating amino acid and peptide care that helps skin look moisturized, supple, and smoother.',
    chooseIf: 'Firmness, suppleness, and a smoother look are your focus — peptide care rather than brightening or exfoliation.',
    price: 78,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: [],
    rating: 4.8,
    reviews: 112,
    image: '/tri-peptide-complex-serum.png',
    description: 'A powerful amino+peptide serum formulated to help firm, hydrate, and visibly smooth the skin while supporting collagen production and improving overall skin texture. This lightweight formula helps soften the appearance of fine lines and leaves the complexion looking refreshed, plump, and radiant.',
    benefits: [
      'Peptides and amino acids support firmer-looking skin',
      'Softens the appearance of fine lines',
      'Hydrates while improving texture',
      'Lightweight daily firming serum',
    ],
    howToUse: 'Apply 2–3 drops to clean skin in the morning and evening. Smooth over the face and neck until absorbed. Follow with moisturizer. Use SPF during the day.',
    keyIngredients: [
      { name: 'Pisum Sativum (Pea) Peptide', benefit: 'Supports firmness and collagen-looking resilience' },
      { name: 'Proline, Glycine & Lysine', benefit: 'Amino acids that rebuild and revitalize' },
      { name: 'Bamboo Leaf/Stem Oil', benefit: 'Botanical finish that supports a smooth, conditioned feel' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Glycerin', 'Proline', 'Glycine', 'Lysine',
      'Pisum Sativum (Pea) Peptide', 'Gluconolactone', 'Sodium Benzoate',
      'Bambusa Vulgaris Leaf/Stem Oil',
    ],
  },
  {
    id: 'beauty-elixir-serum',
    name: 'Beauty Elixir Serum',
    tagline: 'Plump. Hydrate. Nourish.',
    goodFor: 'Lightweight hydration and nourishment that leaves skin feeling soft and looking radiant.',
    chooseIf: 'You want a soft, radiant finish and lightweight botanical nourishment rather than a targeted active for tone or lines.',
    price: 68,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ['Aging', 'Brightening', 'Dry Skin', 'Preventative', 'Redness', 'Sun Damage'],
    badges: [],
    rating: 4.7,
    reviews: 48,
    image: '/beauty-elixir-serum.png',
    description: 'A botanical serum crafted to help your skin bloom with soft radiance. This silky potion wraps the complexion in lightweight hydration and luminous comfort—a sensorial ritual designed to feel like a drop of magic.',
    benefits: [
      'Lightweight botanical hydration',
      'Frankincense and neroli for luminous comfort',
      'Plumps and softens the look of skin',
      'Morning or night whenever skin needs a boost',
    ],
    howToUse: 'Apply 2–3 drops to clean skin in the morning and evening. Gently massage into the face, neck, and décolleté using upward motions. Follow with moisturizer. Use SPF during the day.',
    keyIngredients: [
      { name: 'Squalane', benefit: 'Lightweight lipid support for soft, nourished skin' },
      { name: 'Frankincense Oil', benefit: 'Restorative botanical aroma and comfort' },
      { name: 'Sodium Hyaluronate', benefit: 'Plumps with lightweight hydration' },
    ],
    fullIngredients: [
      'Aloe Barbadensis Leaf Juice', 'Rosa Damascena Flower Water', 'Glycerin', 'Squalane',
      'Sodium Hyaluronate', 'Boswellia Carterii (Frankincense) Oil',
      'Citrus Aurantium Amara (Neroli) Flower Oil', 'Gluconolactone', 'Sodium Benzoate',
    ],
  },
  {
    id: 'bakuchiol-renewal-serum',
    name: 'Bakuchiol Renewal Serum',
    tagline: 'Refine. Even. Brighten.',
    goodFor: 'Helps improve the appearance of fine lines and uneven-looking tone.',
    chooseIf: 'Evening renewal is the goal — fine lines or uneven tone — and you want a gentler alternative to traditional retinoids.',
    usageNote: 'Use in the evening.',
    price: 78,
    size: '1 oz / 30 ml',
    protocolStep: 3,
    categories: ['Serums'],
    skinTypes: ALL_SKIN,
    concerns: ['Acne', 'Aging', 'Brightening', 'Hyperpigmentation', 'Large Pores', 'Preventative', 'Sun Damage'],
    badges: ['Professional Favorite'],
    rating: 4.8,
    reviews: 55,
    image: '/bakuchiol-renewal-serum.png',
    description: 'A refined phyto-retinol serum powered by bakuchiol to visibly smooth, brighten, and refine the complexion. Balanced with niacinamide, beta glucan, hyaluronic acid, and soothing botanical extracts, it supports a more even, supple, and renewed appearance without the irritation often associated with traditional retinoids.',
    benefits: [
      'Phyto-retinol alternative for smoother-looking skin',
      'Brightens and refines without classic retinoid irritation',
      'Niacinamide and beta-glucan support an even, calm look',
      'Evening renewal step for aging and tone concerns',
    ],
    howToUse: 'Apply 2–3 drops to clean skin in the evening. Smooth over the face and neck until absorbed. Follow with moisturizer. Use SPF during the day.',
    keyIngredients: [
      { name: 'Bakuchiol', benefit: 'Phyto-retinol that smooths and brightens' },
      { name: 'Niacinamide', benefit: 'Supports even tone and barrier comfort' },
      { name: 'Beta-Glucan', benefit: 'Soothes while supporting renewal' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Niacinamide', 'Propanediol', 'Cetearyl Olivate', 'Sorbitan Olivate',
      'Glycerin', 'Squalane', 'Aqua', 'Bakuchiol', 'Isoamyl Laurate', 'Camellia Sinensis Leaf Extract',
      'Glycyrrhiza Glabra Root Extract', 'Gluconolactone', 'Sodium Benzoate', 'Panthenol',
      'Phospholipids', 'Lactobacillus Ferment', 'Tocopherol', 'Sodium Phytate', 'Sclerotium Gum',
      'Xanthan Gum', 'Sodium Hyaluronate', 'Beta-Glucan', 'Citric Acid', 'L-arginine',
      'Helianthus Annuus (Sunflower) Seed Oil & Bambusa Vulgaris Extract',
    ],
  },
  {
    id: 'hydration-cloud-cream',
    name: 'Hydration Cloud Cream',
    tagline: 'Nourish. Smooth. Restore.',
    goodFor: 'Daily moisture with a lightweight feel; helps soften skin and maintain a supple appearance.',
    chooseIf: 'You want everyday moisture without heaviness — best for combination, oily, normal, or sensitive skin that prefers a lighter cream.',
    price: 52,
    size: '1.7 oz / 50 ml',
    protocolStep: 5,
    categories: ['Moisturizers'],
    skinTypes: ['Combination', 'Normal', 'Oily', 'Sensitive'],
    concerns: ['Acne', 'Aging', 'Brightening', 'Dry Skin', 'Eye Area', 'Hyperpigmentation', 'Large Pores', 'Preventative', 'Redness', 'Sun Damage'],
    badges: [],
    rating: 4.8,
    reviews: 142,
    image: '/hydration-cloud-cream.png',
    description: 'A weightless moisturizing cream that delivers deep hydration, softens the look of fine lines, and leaves skin balanced, smooth, and radiant. Powered by rose water, aloe, hyaluronic acid, and nourishing botanicals, it absorbs effortlessly to replenish moisture and support a healthy, supple complexion.',
    benefits: [
      'Weightless daily hydration',
      'Softens the look of fine lines',
      'Absorbs effortlessly without heaviness',
      'Ideal lightweight moisturizer for most skin types',
    ],
    howToUse: 'Apply 1–2 pumps to clean skin morning and night after serums. Gently massage into the face, neck, and décolleté using upward motions. Follow with SPF during the daytime.',
    keyIngredients: [
      { name: 'Sodium Hyaluronate', benefit: 'Deep hydration that plumps and softens' },
      { name: 'Aloe Vera Leaf Juice', benefit: 'Soothes while moisturizing' },
      { name: 'Squalane', benefit: 'Lightweight lipid support' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Aloe Barbadensis Leaf Juice', 'Squalane', 'Propanediol',
      'Betaine', 'Sodium Hyaluronate', 'Cetearyl Olivate', 'Cetearyl Alcohol',
      'Butyrospermum Parkii (Shea) Butter', 'Simmondsia Chinensis (Jojoba) Seed Oil',
      'Gluconolactone', 'Sodium Benzoate', 'Bambusa Vulgaris Leaf/Stem Oil',
    ],
  },
  {
    id: 'rich-barrier-cream',
    name: 'Rich Barrier Cream',
    tagline: 'Nourish. Restore. Replenish.',
    goodFor: 'Rich moisture for skin that feels dry; helps soften skin and support the moisture barrier.',
    chooseIf: 'Your skin feels dry, depleted, or needs richer comfort and barrier support — the fuller cream when Cloud Cream is not enough.',
    price: 62,
    size: '1.7 oz / 50 ml',
    protocolStep: 5,
    categories: ['Moisturizers'],
    skinTypes: ALL_SKIN,
    concerns: ['Acne', 'Aging', 'Brightening', 'Dry Skin', 'Eye Area', 'Hyperpigmentation', 'Large Pores', 'Preventative', 'Redness', 'Sun Damage'],
    badges: ['Professional Favorite'],
    rating: 4.9,
    reviews: 241,
    image: '/rich-barrier-cream.png',
    description: 'A rich, indulgent cream that envelops the skin in deep, comforting moisture while reinforcing the barrier for lasting suppleness. Powered by shea butter, rosewater, squalane, and hyaluronic acid, it smooths, nourishes, and restores the complexion to a state of velvety, resilient radiance.',
    benefits: [
      'Deep, comforting moisture for dry and depleted skin',
      'Reinforces barrier for lasting suppleness',
      'Shea, squalane, and HA restore resilience',
      'Rich finish without greasy heaviness',
    ],
    howToUse: 'Apply 1–2 pumps to clean skin morning and night after serums. Gently massage into the face, neck, and décolleté using upward motions. Follow with SPF during the daytime.',
    keyIngredients: [
      { name: 'Shea Butter', benefit: 'Deep nourishment and barrier comfort' },
      { name: 'Squalane', benefit: 'Lightweight lipids that reinforce barrier' },
      { name: 'Sodium Hyaluronate', benefit: 'Hydrates within a richer cream base' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Aloe Barbadensis Leaf Juice',
      'Butyrospermum Parkii (Shea) Butter', 'Cetearyl Olivate', 'Sorbitan Olivate',
      'Rosa Canina Fruit Oil', 'Glycerin', 'Sodium Hyaluronate', 'Cetyl Alcohol',
      'Gluconolactone', 'Sodium Benzoate', 'Squalane', 'Arginine',
      'Simmondsia Chinensis (Jojoba) Seed Oil', 'Boswellia Carterii Oil',
    ],
  },
  {
    id: 'eye-cream',
    name: 'Eye Recovery Complex',
    tagline: 'Brighten. Depuff. Hydrate.',
    goodFor: 'Hydrates the eye area and may temporarily reduce the appearance of puffiness for a fresher look.',
    chooseIf: 'The eye area is a concern — puffiness, dryness, or a tired look. Skip it if your protocol does not need targeted eye care.',
    price: 58,
    size: '0.5 oz / 15 ml',
    protocolStep: 4,
    categories: ['Eye Care'],
    skinTypes: ALL_SKIN,
    concerns: ['Aging', 'Brightening', 'Dry Skin', 'Eye Area', 'Hyperpigmentation', 'Preventative', 'Sun Damage'],
    badges: [],
    rating: 4.7,
    reviews: 143,
    image: '/eye-recovery-complex.png',
    description: 'A refined eye cream that delivers a refreshing veil of hydration while awakening the delicate eye area with caffeine and antioxidant-rich green tea. Infused with niacinamide, hyaluronic acid, and nourishing botanicals, it smooths the look of tired eyes and leaves the skin feeling cushioned, refreshed, and softly illuminated.',
    benefits: [
      'Hydrates the delicate eye area',
      'Caffeine and green tea help refresh tired-looking eyes',
      'Niacinamide and HA smooth and cushion',
      'Gentle enough for morning and evening use',
    ],
    howToUse: 'Apply a small amount to the under-eye area morning and evening using gentle tapping motions until fully absorbed. Avoid direct contact with eyes.',
    keyIngredients: [
      { name: 'Caffeine', benefit: 'Temporarily refreshes and de-puffs' },
      { name: 'Green Tea Extract', benefit: 'Antioxidant support for the eye area' },
      { name: 'Niacinamide', benefit: 'Supports a brighter, smoother look' },
    ],
    fullIngredients: [
      'Rosa Damascena Flower Water', 'Aloe Barbadensis Leaf Juice', 'Water', 'Niacinamide',
      'Squalane', 'Glycerin', 'Propanediol', 'Cetearyl Olivate', 'Sorbitan Olivate', 'Betaine',
      'Lactobacillus/Oat Ferment Extract Filtrate', 'Phospholipids', 'Panthenol',
      'Lactobacillus Ferment Lysate', 'Camellia Sinensis Leaf Extract', 'Punica Granatum Extract',
      'Caffeine', 'Butyrospermum Parkii (Shea) Butter', 'Simmondsia Chinensis (Jojoba) Seed Oil',
      'Rosa Canina Fruit Oil', 'Gluconolactone', 'Sodium Benzoate', 'Cetyl Alcohol', 'Tocopherol',
      'Sodium Citrate', 'Citrus Aurantium Amara (Bitter Orange) Flower Oil', 'Sclerotium Gum',
      'Sodium Hyaluronate', 'Citric Acid',
    ],
  },
  {
    id: 'the-holy-grail',
    name: 'The Holy Grail Oil',
    tagline: 'Restore. Illuminate. Revitalize.',
    goodFor: 'Squalane-based nourishment for softness and comfort, especially when skin feels dry.',
    chooseIf: 'Skin wants extra softness and comfort after moisturizer — especially dry or depleted skin.',
    price: 88,
    size: '1 oz / 30 ml',
    protocolStep: 6,
    categories: ['Facial Oils'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Best Seller'],
    rating: 4.9,
    reviews: 329,
    image: '/the-holy-grail-oil.png',
    description: 'A luxurious skin oil that harnesses the ancient wisdom of botanicals and the cutting-edge science of antioxidant-rich squalane to deliver radiant, resilient skin. Infused with Amaranthus-derived squalane, Frankincense, and Myrrh, this skin oil is a ritual of renewal.',
    benefits: [
      'Seals in moisture with plant-derived squalane',
      'Frankincense and myrrh support tone and vitality',
      'Lightweight finishing oil for AM or PM',
      'Non-heavy ritual of renewal for all skin types',
    ],
    howToUse: 'Massage 2–3 drops to skin. Use morning or night.',
    keyIngredients: [
      { name: 'Squalane', benefit: 'Mimics skin lipids for seamless hydration' },
      { name: 'Myrrh Oil', benefit: 'Restorative resin for resilient-looking skin' },
      { name: 'Frankincense Oil', benefit: 'Illuminating botanical antioxidant support' },
    ],
    fullIngredients: [
      'Squalane', 'Myrrh (Commiphora Myrrha) Oil', 'Frankincense (Boswellia Carterii) Oil',
    ],
  },
  {
    id: 'vitamin-c-ha-peptide-trio',
    name: 'Vitamin C 20% + Hyaluronic Acid + Tri-Peptide Trio',
    tagline: 'Brighten. Hydrate. Firm.',
    goodFor: 'Three treatment serums together: vitamin C for tone, hyaluronic acid for hydration, and peptides for a firmer look.',
    chooseIf: 'You want the brightening, hydrating, and peptide serums as one set instead of buying them separately.',
    usageNote: 'Each bottle is 1 oz. Introduce one new serum at a time, and use SPF with vitamin C.',
    price: 165,
    size: 'Set of 3 · 1 oz each',
    protocolStep: 3,
    includes: ['brighten-glow-c-20', 'hyaluronic-acid-serum', 'amino-acid-serum'],
    categories: ['Sets'],
    skinTypes: ALL_SKIN,
    concerns: ALL_CONCERNS,
    badges: ['Set'],
    rating: 0,
    reviews: 0,
    image: '/vitamin-c-ha-peptide-trio.png',
    description: 'Brighten & Glow C Serum 20%, Hyaluronic Acid Serum, and Tri-peptide Complex Serum, sold together. $165 for the set, $194 when the three serums are purchased separately.',
    benefits: [
      'Vitamin C 20% for dullness and uneven-looking tone',
      'Hyaluronic acid for lightweight hydration',
      'Tri-peptide complex for a smoother, firmer look',
      'Save $29 compared with buying each serum on its own',
    ],
    howToUse: 'Use one serum for your main concern. Vitamin C in the morning with SPF, hyaluronic acid morning or evening under moisturizer, and the tri-peptide serum morning or evening. Add a second serum only as your skin tolerates it.',
    keyIngredients: [
      { name: 'Ascorbic Acid 20%', benefit: 'Potent antioxidant that brightens and protects' },
      { name: 'Sodium Hyaluronate', benefit: 'Multi-weight hydration that plumps and softens' },
      { name: 'Pisum Sativum (Pea) Peptide', benefit: 'Supports firmness and collagen-looking resilience' },
    ],
    fullIngredients: [
      'Brighten & Glow C Serum 20% — see that product for its full list',
      'Hyaluronic Acid Serum — see that product for its full list',
      'Tri-peptide Complex Serum — see that product for its full list',
    ],
  },
]

export const SKIN_CONCERNS = [
  { id: 'aging', label: 'Aging', icon: '✦', description: 'Target fine lines, loss of firmness, and skin texture' },
  { id: 'brightening', label: 'Brightening', icon: '◈', description: 'Even tone and restore a luminous, healthy glow' },
  { id: 'hyperpigmentation', label: 'Hyperpigmentation', icon: '▣', description: 'Reduce dark spots and uneven skin discoloration' },
  { id: 'large-pores', label: 'Large Pores', icon: '◉', description: 'Minimize pore appearance for smoother-looking skin' },
  { id: 'preventative', label: 'Preventative Care', icon: '◇', description: 'Protect skin health before concerns develop' },
  { id: 'sun-damage', label: 'Sun Damage', icon: '◎', description: 'Address the visible effects of UV exposure' },
  { id: 'acne', label: 'Acne', icon: '○', description: 'Clarify and support clearer-looking skin' },
  { id: 'dry-skin', label: 'Dry Skin', icon: '◐', description: 'Restore softness, comfort, and lasting hydration' },
  { id: 'redness', label: 'Redness', icon: '◑', description: 'Calm and soothe reactive, sensitized skin' },
  { id: 'eye-area', label: 'Eye Area', icon: '◔', description: 'Targeted care for the delicate skin around eyes' },
]

/** Single formulas for a protocol step. Sets stay in the catalog and out of step lists. */
export function productsForStep(step: number): Product[] {
  return PRODUCTS.filter(p => p.protocolStep === step && !isSet(p))
}

export function includedProducts(product: Product): Product[] {
  return (product.includes ?? [])
    .map(id => PRODUCTS.find(item => item.id === id))
    .filter((item): item is Product => Boolean(item))
}

export const INDIVIDUAL_PRODUCT_COUNT = PRODUCTS.filter(product => !isSet(product)).length

export const PROTOCOL_STEPS = PROTOCOL_STEP_META.map(meta => ({
  ...meta,
  products: productsForStep(meta.step).map(p => p.id),
}))

/** Product-backed steps only (excludes Protect guidance). */
export const PRODUCT_PROTOCOL_STEPS = PROTOCOL_STEP_META.filter(s => s.productBacked !== false)
