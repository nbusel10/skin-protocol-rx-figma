/**
 * Layout explorations for a homepage block that could stand in for Outcomes.
 * Figures are samples for the design. They are not product claims.
 */

const EYEBROW = 'text-[13px] font-semibold tracking-[0.21em] uppercase text-[#ab8584]'
const LABEL = 'text-[11px] font-semibold tracking-[0.16em] uppercase text-[#ab8584]'
const HEADING =
  'my-3 max-w-[740px] font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.08] tracking-[-0.04em]'
const NOTE = 'mt-8 text-[12px] tracking-[0.04em] text-[#6D6A63]'

const ACTIVES = [
  {
    name: 'Vitamin C',
    icon: 'citrus',
    detail: 'L-ascorbic acid',
    figure: '12',
    unit: 'weeks',
    finding: 'A brighter, more even look.',
    note: 'Published photodamage research on topical vitamin C.',
  },
  {
    name: 'Hyaluronic acid',
    icon: 'drop',
    detail: 'Sodium hyaluronate',
    figure: '24',
    unit: 'hours',
    finding: 'Skin that feels more hydrated.',
    note: 'Humectant research on a temporarily plumper look.',
  },
  {
    name: 'Peptides',
    icon: 'chain',
    detail: 'Pea peptide',
    figure: '8',
    unit: 'weeks',
    finding: 'A smoother, firmer-looking surface.',
    note: 'Peptide research on the look of firmness and texture.',
  },
] as const

function ActiveIcon({ name }: { name: (typeof ACTIVES)[number]['icon'] }) {
  const stroke = { fill: 'none', stroke: '#ab8584', strokeWidth: 1.15, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8">
      {name === 'citrus' ? (
        <>
          <circle cx="16" cy="16" r="10" {...stroke} />
          <path d="M16 6.5 V25.5 M7.2 11.2 L24.8 20.8 M7.2 20.8 L24.8 11.2" {...stroke} />
        </>
      ) : null}
      {name === 'drop' ? <path d="M16 5.5 C16 5.5 7.5 15.2 7.5 20.2 a8.5 8.5 0 0 0 17 0 C24.5 15.2 16 5.5 16 5.5 Z" {...stroke} /> : null}
      {name === 'chain' ? (
        <>
          <circle cx="8" cy="16" r="4.2" {...stroke} />
          <circle cx="16" cy="16" r="4.2" {...stroke} />
          <circle cx="24" cy="16" r="4.2" {...stroke} />
        </>
      ) : null}
    </svg>
  )
}

const FORMULAS = [
  {
    name: 'Brighten & Glow C Serum',
    goodFor: 'Dullness and uneven-looking tone.',
    findings: [
      {
        name: 'L-ascorbic acid',
        benefit: 'Brightness',
        figure: '83%',
        line: 'said skin looked brighter after 4 weeks.',
        source: 'Four-week study of a serum with L-ascorbic acid. 30 women.',
      },
    ],
  },
  {
    name: 'Hyaluronic Acid Serum',
    goodFor: 'Skin that feels tight or looks dull from lack of water.',
    findings: [
      {
        name: 'Sodium hyaluronate',
        benefit: 'Hydration',
        figure: '55%',
        line: 'more skin hydration after 6 weeks.',
        source: 'Six-week study of 40 women using a hyaluronic acid serum twice a day.',
      },
    ],
  },
  {
    name: 'The Holy Grail Oil',
    goodFor: 'Squalane-based nourishment for softness and comfort, especially when skin feels dry.',
    findings: [
      {
        name: 'Squalane',
        benefit: 'Softness',
        figure: '97%',
        line: 'agreed skin felt softer the morning after use.',
        source: 'Four-week consumer test of a squalane facial oil.',
      },
      {
        name: 'Frankincense',
        benefit: 'Fine lines',
        figure: '30 days',
        line: 'Fine lines and roughness improved with a boswellic-acid cream.',
        source: 'Split-face study of 15 women. 0.5% boswellic acids from frankincense resin, once a day.',
      },
    ],
  },
] as const

const FORMULA_NOTE =
  'Published ingredient studies, not trials of these formulas. The vitamin C serum in that study also included other actives. Frankincense research reported fine lines and roughness, not skin tone.'

function Finding({
  item,
}: {
  item: (typeof FORMULAS)[number]['findings'][number]
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className={LABEL}>{item.name}</p>
        <p className="font-serif text-[15px] leading-none text-[#ab8584]">{item.benefit}</p>
      </div>
      <p className="mt-2 whitespace-nowrap font-serif text-[32px] leading-none tracking-[-0.04em] text-[#252520]">{item.figure}</p>
      <p className="mt-2 text-[14px] leading-snug text-[#252520]">{item.line}</p>
      <p className="mt-1 text-[12px] leading-snug text-[#6D6A63]">{item.source}</p>
    </div>
  )
}

function OptionIntro({ kicker, title, note }: { kicker: string; title: string; note: string }) {
  return (
    <div className="border-t border-[#E4D6D2] bg-[#fffdfa] px-6 py-6 md:px-[max(36px,8vw)]">
      <p className={LABEL}>{kicker}</p>
      <p className="mt-2 font-serif text-[26px] leading-none tracking-[-0.03em] text-[#252520]">{title}</p>
      <p className="mt-3 max-w-[40rem] text-[15px] leading-relaxed text-[#595750]">{note}</p>
    </div>
  )
}

function IngredientColumns() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-14 text-[#252520] md:px-[max(36px,8vw)] md:py-16">
      <p className={EYEBROW}>The actives</p>
      <h2 className={HEADING}>Three ingredients. Three findings.</h2>
      <p className="max-w-[540px] text-[17px] leading-relaxed text-[#595750]">
        Vitamin C, hyaluronic acid, and peptides, each with one result from published ingredient research.
      </p>
      <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-0">
        {ACTIVES.map((item, index) => (
          <div key={item.name} className={index === 0 ? 'md:pr-10' : 'md:border-l md:border-[#E4D6D2] md:pl-10'}>
            <ActiveIcon name={item.icon} />
            <p className={`${LABEL} mt-4`}>{item.name}</p>
            <p className="mt-5 font-serif text-[72px] leading-none tracking-[-0.045em] text-[#252520]">{item.figure}</p>
            <p className="mt-3 text-[12px] font-semibold tracking-[0.2em] text-[#ab8584] uppercase">{item.unit}</p>
            <p className="mt-5 max-w-[16rem] font-serif text-[22px] leading-snug tracking-[-0.03em]">{item.finding}</p>
            <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-[#595750]">{item.note}</p>
          </div>
        ))}
      </div>
      <p className={NOTE}>Sample figures for this layout. Replace with sourced studies before publishing.</p>
    </section>
  )
}

function IngredientRows() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-14 text-[#252520] md:px-[max(36px,8vw)] md:py-16">
      <p className={EYEBROW}>The actives</p>
      <h2 className={HEADING}>Proof, set in a quiet list.</h2>
      <p className="max-w-[540px] text-[17px] leading-relaxed text-[#595750]">
        The finding leads. The number sits at the end of the line, the way a study note would.
      </p>
      <div className="mt-10 border-t border-[#E4D6D2]">
        {ACTIVES.map(item => (
          <div
            key={item.name}
            className="grid gap-3 border-b border-[#E4D6D2] py-7 md:grid-cols-[11rem_minmax(0,1fr)_auto] md:items-baseline md:gap-10"
          >
            <p className={LABEL}>{item.name}</p>
            <div>
              <p className="font-serif text-[26px] leading-none tracking-[-0.03em]">{item.finding}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#595750]">{item.note}</p>
            </div>
            <p className="font-serif text-[22px] leading-none tracking-[-0.03em] text-[#ab8584]">
              {item.figure} {item.unit}
            </p>
          </div>
        ))}
      </div>
      <p className={NOTE}>Sample figures for this layout. Replace with sourced studies before publishing.</p>
    </section>
  )
}

function IngredientTimeline() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-14 text-[#252520] md:px-[max(36px,8vw)] md:py-16">
      <p className={EYEBROW}>The actives</p>
      <h2 className={HEADING}>The same story, drawn as a line.</h2>
      <p className="max-w-[540px] text-[17px] leading-relaxed text-[#595750]">
        A short vertical path, closer to the outcomes timeline, with one ingredient at each mark.
      </p>
      <ol className="mt-12 max-w-[640px] list-none p-0">
        {ACTIVES.map((item, index) => {
          const last = index === ACTIVES.length - 1
          return (
            <li key={item.name} className={`relative pl-12 ${last ? '' : 'pb-8'}`}>
              <span aria-hidden="true" className={`absolute left-[6px] w-px bg-[#C4A8A6] ${last ? 'top-0 h-4' : 'top-[7px] bottom-0'}`} />
              <span aria-hidden="true" className={`absolute left-0 z-[1] h-3.5 w-3.5 rounded-full border border-[#ab8584] ${last ? 'top-4 bg-[#ab8584]' : 'top-0 bg-[#f5f0eb]'}`} />
              <div className={last ? 'rounded-2xl bg-[#fffdfa] p-4' : ''}>
                <p className={LABEL}>{item.name}</p>
                <h3 className="mt-2 font-serif text-[22px] leading-none tracking-[-0.03em]">{item.finding}</h3>
                <p className="mt-3 text-[15px] leading-snug text-[#252520]">
                  {item.figure} {item.unit}. {item.note}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
      <p className={NOTE}>Sample figures for this layout. Replace with sourced studies before publishing.</p>
    </section>
  )
}

function FormulaColumns() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-10 text-[#252520] md:px-[max(36px,8vw)] md:py-12">
      <p className={EYEBROW}>The formulas</p>
      <h2 className={HEADING}>Three formulas. What each one is for.</h2>
      <div className="mt-8 grid gap-8 border-t border-[#E4D6D2] pt-6 md:grid-cols-3 md:gap-0">
        {FORMULAS.map((formula, index) => (
          <article key={formula.name} className={index === 0 ? 'md:pr-8' : 'md:border-l md:border-[#E4D6D2] md:pl-8'}>
            <h3 className="font-serif text-[22px] leading-[1.15] tracking-[-0.03em]">{formula.name}</h3>
            <p className="mt-2 text-[14px] leading-snug text-[#252520]">{formula.goodFor}</p>
            <div className="mt-5 space-y-5">
              {formula.findings.map(item => (
                <Finding key={item.name} item={item} />
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className={NOTE}>{FORMULA_NOTE}</p>
    </section>
  )
}

function FormulaRows() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-10 text-[#252520] md:px-[max(36px,8vw)] md:py-12">
      <p className={EYEBROW}>The formulas</p>
      <h2 className={HEADING}>Each formula on one line.</h2>
      <div className="mt-6 border-t border-[#E4D6D2]">
        {FORMULAS.map(formula => (
          <article key={formula.name} className="grid gap-4 border-b border-[#E4D6D2] py-5 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] md:gap-10">
            <div>
              <h3 className="font-serif text-[22px] leading-[1.15] tracking-[-0.03em]">{formula.name}</h3>
              <p className="mt-2 text-[14px] leading-snug text-[#252520]">{formula.goodFor}</p>
            </div>
            <div className={`grid gap-4 ${formula.findings.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {formula.findings.map(item => (
                <Finding key={item.name} item={item} />
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className={NOTE}>{FORMULA_NOTE}</p>
    </section>
  )
}

function FormulaTight() {
  return (
    <section className="bg-[#f5f0eb] px-6 py-10 text-[#252520] md:px-[max(36px,8vw)] md:py-12">
      <p className={EYEBROW}>The formulas</p>
      <h2 className={HEADING}>The three, kept close.</h2>
      <div className="mt-6 divide-y divide-[#E4D6D2] border-y border-[#E4D6D2]">
        {FORMULAS.map(formula => (
          <article key={formula.name} className="grid gap-3 py-4 md:grid-cols-[14rem_minmax(0,1fr)] md:items-baseline md:gap-8">
            <div>
              <h3 className="font-serif text-[20px] leading-tight tracking-[-0.03em]">{formula.name}</h3>
              <p className="mt-1 text-[14px] leading-snug text-[#595750]">{formula.goodFor}</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {formula.findings.map(item => (
                <p key={item.name} className="text-[14px] leading-snug text-[#252520]">
                  <span className={LABEL}>{item.name}</span>
                  <span className="mt-1 block whitespace-nowrap font-serif text-[22px] leading-none tracking-[-0.03em]">{item.figure}</span>
                  <span className="mt-1 block">{item.line}</span>
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className={NOTE}>{FORMULA_NOTE}</p>
    </section>
  )
}

export default function ProofIdeasPreview() {
  return (
    <div className="theme-clear min-h-screen bg-[#f5f0eb] text-[#252520]">
      <header className="px-6 pt-14 pb-8 md:px-[max(36px,8vw)] md:pt-16">
        <h1 className="max-w-[760px] font-serif text-[clamp(36px,4vw,52px)] leading-[1.08] font-normal tracking-[-0.03em]">
          In place of Outcomes
        </h1>
        <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-[#595750]">
          Six homepage sections. The first three are ingredient findings. The last three put Brighten & Glow, Hyaluronic Acid Serum, and The Holy Grail Oil in one tighter block.
        </p>
      </header>

      <OptionIntro
        kicker="Idea 1 — Example A"
        title="Three large figures"
        note="Vitamin C, hyaluronic acid, and peptides in equal columns. The number is the first thing you read."
      />
      <IngredientColumns />

      <OptionIntro
        kicker="Idea 1 — Example B"
        title="A study list"
        note="The same three findings, set as rows. The result is in serif. The timing sits in rose at the right."
      />
      <IngredientRows />

      <OptionIntro
        kicker="Idea 1 — Example C"
        title="A short timeline"
        note="Closer to the outcomes timeline. One ingredient, one finding, one mark."
      />
      <IngredientTimeline />

      <OptionIntro
        kicker="Idea 2 — Example A"
        title="Three columns"
        note="Brighten & Glow, Hyaluronic Acid Serum, and The Holy Grail Oil side by side. What each is for, then the ingredient finding."
      />
      <FormulaColumns />

      <OptionIntro
        kicker="Idea 2 — Example B"
        title="One row each"
        note="The same three formulas, each on a single band so the block stays shorter."
      />
      <FormulaRows />

      <OptionIntro
        kicker="Idea 2 — Example C"
        title="The tightest set"
        note="Names on the left, findings on the right, with less space between the three."
      />
      <FormulaTight />
    </div>
  )
}
