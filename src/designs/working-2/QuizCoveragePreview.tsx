import { Fragment } from 'react'

/** Client-facing quiz coverage: how often each product is recommended by routine-size choice. */

/** 4 skin × 256 concerns × 4 reactivity × 63 non-empty Q5 multi-select combos. */
const PER_CHOICE = 258048

const PRODUCTS = [
  'Chamomile cleanser',
  'Daily Refining Gel',
  'Toner',
  'Bakuchiol',
  'Tri-peptide',
  'Vitamin C 20%',
  'Hyaluronic Acid',
  'Matrix',
  'Beauty Elixir',
  'Eye cream',
  'Rich cream',
  'Cloud cream',
  'Holy Grail Oil',
  'TripleGlow (weekly)',
] as const

/**
 * Times each product is recommended in the routine.
 * For 3-product Essentials, Treat counts include the “Add a personalized serum” offer
 * (cleanser + toner + moisturizer stay the fixed 3; the serum is the opt-in Treat).
 */
const IN_ROUTINE = {
  three: [175518, 82530, 193536, 41205, 64950, 48159, 10503, 47092, 46139, 0, 161280, 96768, 0, 0],
  four: [175518, 82530, 193536, 50930, 82042, 60786, 12236, 26748, 25306, 0, 161280, 96768, 0, 0],
  six: [175518, 82530, 193536, 50930, 82042, 60786, 12236, 26748, 25306, 258048, 161280, 96768, 64512, 96012],
} as const

/**
 * Times each product is an "Also consider" runner-up (serum, cleanser, Holy Grail, or TripleGlow).
 * Index order matches PRODUCTS. Toner, creams, and eye cream stay 0.
 * TripleGlow is Also whenever offered as a complementary cleanser and not already weekly In routine.
 * Complementary TripleGlow is offered on every non-reactive result.
 */
const ALSO_CONSIDER = {
  three: [76734, 174006, 0, 64411, 62269, 57418, 22158, 24978, 26796, 0, 0, 0, 64512, 129024],
  four: [76734, 174006, 0, 65622, 51075, 51424, 22893, 32482, 34534, 0, 0, 0, 64512, 129024],
  six: [76734, 174006, 0, 65622, 51075, 51424, 22893, 32482, 34534, 0, 0, 0, 0, 33012],
} as const

const STEPS = [
  { mark: '01', name: 'Cleanse', indices: [0, 1] },
  { mark: '02', name: 'Tone', indices: [2] },
  { mark: '03', name: 'Treat', indices: [3, 4, 5, 6, 7, 8] },
  { mark: '04', name: 'Eye Care', indices: [9] },
  { mark: '05', name: 'Moisturize', indices: [10, 11] },
  { mark: '06', name: 'Nourish', indices: [12] },
  { mark: 'W', name: 'Weekly', indices: [13] },
] as const

const GROUPS = [
  {
    sizeKey: 'three' as const,
    sizeLabel: '3 products',
    sizeColor: '#9A958C',
    alsoLabel: 'Also · 3',
  },
  {
    sizeKey: 'four' as const,
    sizeLabel: '4 products',
    sizeColor: '#6B8FAD',
    alsoLabel: 'Also · 4',
  },
  {
    sizeKey: 'six' as const,
    sizeLabel: 'Full (up to 6)',
    sizeColor: '#7A9B7E',
    alsoLabel: 'Also · Full',
  },
] as const

const ALSO_COLOR = '#ab8584'

function pct(count: number): number {
  return Math.round((count / PER_CHOICE) * 1000) / 10
}

function pctLabel(count: number): string {
  const value = pct(count)
  return value === 0 ? '0%' : `${value}%`
}

function ProductBars({ index }: { index: number }) {
  const name = PRODUCTS[index]
  return (
    <div>
      <p className="mb-2 text-[13px] font-medium text-[#252520]">{name}</p>
      <div className="space-y-1.5">
        {GROUPS.map(g => {
          const inCount = IN_ROUTINE[g.sizeKey][index]
          const alsoCount = ALSO_CONSIDER[g.sizeKey][index]
          const inWidth = pct(inCount)
          const alsoWidth = pct(alsoCount)
          return (
            <div key={g.sizeKey} className="space-y-1">
              <div className="grid grid-cols-[7.5rem_1fr_3.25rem] items-center gap-3">
                <span className="text-[11px] tracking-wide text-[#6D6A63]">{g.sizeLabel}</span>
                <div className="h-3 bg-[#EDE8E0]">
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.max(inWidth, inWidth > 0 ? 0.4 : 0)}%`,
                      backgroundColor: g.sizeColor,
                    }}
                  />
                </div>
                <span className="text-right text-[12px] tabular-nums text-[#45403F]">{pctLabel(inCount)}</span>
              </div>
              <div className="grid grid-cols-[7.5rem_1fr_3.25rem] items-center gap-3">
                <span className="text-[11px] tracking-wide text-[#6D6A63]">{g.alsoLabel}</span>
                <div className="h-3 bg-[#EDE8E0]">
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.max(alsoWidth, alsoWidth > 0 ? 0.4 : 0)}%`,
                      backgroundColor: ALSO_COLOR,
                    }}
                  />
                </div>
                <span className="text-right text-[12px] tabular-nums text-[#45403F]">{pctLabel(alsoCount)}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function QuizCoveragePreview() {
  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#252520]">
      <div className="border-b border-[#D6CEC3] bg-[#FFFDFA]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.18em] text-[#ab8584] uppercase">Quiz coverage</p>
            <h1 className="mt-1 font-serif text-[clamp(1.8rem,4vw,2.6rem)] leading-tight tracking-[-0.03em]">
              How often each product is recommended
            </h1>
          </div>
          <a
            href="/designs/working-2"
            className="text-[12px] font-semibold tracking-[0.08em] text-[#6D6A63] uppercase underline-offset-4 hover:text-[#ab8584] hover:underline"
          >
            ← Back to Working-2
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-10 px-6 py-10 md:px-10 md:py-14">
        <p className="max-w-3xl text-[16px] leading-relaxed text-[#595750]">
          For each routine-size choice in the quiz (3 products, 4 products, or full up to 6), every other answer
          combination was run — 258,048 per choice, including every non-empty multi-select combo for question 5.
          Bars show how many of those answers include each product in the routine, or as an “Also consider”
          alternative serum or daily cleanser. Products are grouped by protocol step.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ['258,048', 'Combinations for 3-product choice'],
            ['258,048', 'Combinations for 4-product choice'],
            ['258,048', 'Combinations for full (up to 6)'],
          ].map(([value, label]) => (
            <div key={label} className="border border-[#D6CEC3] bg-[#FFFDFA] px-5 py-4">
              <p className="font-serif text-3xl tracking-[-0.03em]">{value}</p>
              <p className="mt-1 text-[13px] text-[#6D6A63]">{label}</p>
            </div>
          ))}
        </div>

        <div className="border border-[#D6CEC3] bg-[#EDE8E0] px-5 py-4 text-[14px] leading-relaxed text-[#45403F]">
          <p className="font-semibold text-[#252520]">How to read the chart</p>
          <p className="mt-1">
            For each product, the gray / blue / green bars are times it is the recommended pick. The rose bars are
            “Also consider” runner-ups. On 3-product Essentials, Treat bars include the “Add a personalized serum”
            offer (the top-scoring serum), not only Matrix/Elixir toner swaps when reactivity is Often.
          </p>
        </div>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl tracking-[-0.02em]">Share of combinations by protocol step</h2>
              <p className="mt-1 text-[13px] text-[#6D6A63]">
                % of the 258,048 answer combinations for that routine choice.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-[12px] font-medium">
              {GROUPS.map(g => (
                <span key={g.sizeKey} className="inline-flex items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5" style={{ backgroundColor: g.sizeColor }} />
                  {g.sizeLabel}
                </span>
              ))}
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5" style={{ backgroundColor: ALSO_COLOR }} />
                Also consider
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {STEPS.map(step => (
              <div key={step.name} className="border border-[#D6CEC3] bg-[#FFFDFA]">
                <div className="flex items-baseline gap-3 border-b border-[#E8E2D8] bg-[#EDE8E0] px-5 py-3 md:px-6">
                  <span className="font-serif text-sm text-[#ab8584]">{step.mark}</span>
                  <h3 className="font-serif text-xl tracking-[-0.02em]">{step.name}</h3>
                </div>
                <div className="space-y-5 p-5 md:p-6">
                  {step.indices.map(index => (
                    <ProductBars key={PRODUCTS[index]} index={index} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-[#6D6A63]">
            Source: buildProtocol over 4 skin types × 256 concern sets × 4 reactivity answers × 63 question-5
            multi-select combos, for each of the 3 routine-size choices. 3-product Treat “in” counts include the
            Essentials optional serum offer. “Also consider” covers the next-ranked serum, the losing daily cleanser,
            Holy Grail when allowed, and TripleGlow as a complementary cleanser on every non-reactive result. On Full,
            TripleGlow can also be In routine as weekly polish. Toner, creams, and eye cream are never the alternative.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl tracking-[-0.02em]">Exact counts</h2>
          <p className="mt-1 mb-4 text-[13px] text-[#6D6A63]">
            Out of 258,048 combinations per routine-size column. In routine = placed in the protocol. Also = shown as
            “Also consider.”
          </p>
          <div className="overflow-x-auto border border-[#D6CEC3] bg-[#FFFDFA]">
            <table className="min-w-full text-left text-[13px]">
              <thead className="border-b border-[#D6CEC3] bg-[#EDE8E0] text-[11px] tracking-[0.08em] text-[#6D6A63] uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold text-right">3 in</th>
                  <th className="px-4 py-3 font-semibold text-right">3 also</th>
                  <th className="px-4 py-3 font-semibold text-right">4 in</th>
                  <th className="px-4 py-3 font-semibold text-right">4 also</th>
                  <th className="px-4 py-3 font-semibold text-right">Full in</th>
                  <th className="px-4 py-3 font-semibold text-right">Full also</th>
                </tr>
              </thead>
              <tbody>
                {STEPS.map(step => (
                  <Fragment key={step.name}>
                    <tr className="border-b border-[#E8E2D8] bg-[#F7F4EF]">
                      <td colSpan={7} className="px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#ab8584] uppercase">
                        {step.mark} · {step.name}
                      </td>
                    </tr>
                    {step.indices.map(index => {
                      const name = PRODUCTS[index]
                      return (
                        <tr key={name} className="border-b border-[#E8E2D8] last:border-0">
                          <td className="px-4 py-2.5 font-medium">{name}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{IN_ROUTINE.three[index].toLocaleString()}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{ALSO_CONSIDER.three[index].toLocaleString()}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{IN_ROUTINE.four[index].toLocaleString()}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{ALSO_CONSIDER.four[index].toLocaleString()}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{IN_ROUTINE.six[index].toLocaleString()}</td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{ALSO_CONSIDER.six[index].toLocaleString()}</td>
                        </tr>
                      )
                    })}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="border border-[#D6B8A8] bg-[#F6EDE8] px-5 py-4 text-[14px] leading-relaxed text-[#45403F]">
          <p className="font-semibold text-[#252520]">Why the 4-product choice is not always 4 products</p>
          <p className="mt-1">
            If someone picks “4 products” but also answers “Often” on reactivity, the toner is left out, so the routine
            has 3 products (cleanser + serum + moisturizer). That happens in 64,512 of the 258,048 four-product
            combinations (25%). The full choice always includes eye cream; Holy Grail Oil is in the Full routine whenever
            Acne and Oily Skin are not selected (~25%), and shows as Also consider on 3- and 4-product choices in those
            same cases.
          </p>
        </div>
      </div>
    </div>
  )
}
