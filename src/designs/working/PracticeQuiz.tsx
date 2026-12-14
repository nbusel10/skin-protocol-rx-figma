import { useState } from 'react'
import { submitSpaPartnership } from '../../lib/spaPartnership'

const YES_NO = ['Yes', 'No'] as const

const QUESTIONS = [
  {
    id: 'practice',
    prompt: 'What kind of practice is this?',
    hint: 'We review the setting before we open a partner account.',
    options: ['Day spa', 'Med spa', 'Solo esthetician', 'Dermatology', 'Wellness center', 'Other'],
  },
  {
    id: 'services',
    prompt: 'What services does the practice currently offer?',
    hint: 'Select every service that applies.',
    multiple: true,
    options: ['Facials', 'Manicures / pedicures', 'Massages', 'Medical treatments', 'Other'],
  },
  {
    id: 'license',
    prompt: 'Which license covers the work?',
    hint: 'A current credential is part of the review.',
    options: ['Esthetician license', 'Medical license', 'Cosmetology license', 'In process'],
  },
  {
    id: 'retail',
    prompt: 'Are you licensed for retail?',
    hint: 'Needed if products will be sold from the practice.',
    options: ['Yes', 'No'],
  },
  {
    id: 'rooms',
    prompt: 'How many treatment rooms?',
    hint: 'This tells us the scale of the practice.',
    options: ['Just me', '2–3 rooms', '4–6 rooms', '7 or more'],
  },
  {
    id: 'years',
    prompt: 'How many years has the practice been open?',
    hint: 'Choose the closest span. Opening soon is fine.',
    options: ['Opening soon', 'Under 2 years', '2–5 years', 'More than 5'],
  },
  {
    id: 'placement',
    prompt: 'How will Skin Protocol RX be used?',
    hint: 'Tell us how the line will show up in the practice.',
    dual: [
      { id: 'treatmentUse', prompt: 'Will Skin Protocol RX be used during treatments?' },
      { id: 'retailDisplay', prompt: 'Will Skin Protocol RX be offered in a retail display?' },
    ],
  },
  {
    id: 'volume',
    prompt: 'What is your estimated monthly retail product volume?',
    hint: 'A rough total is enough. This helps us understand the scale of the practice.',
    options: ['Just starting', 'Under $1,000', '$1,000–$3,000', 'Over $3,000'],
  },
] as const

const LICENSE_WITH_NUMBER = ['Esthetician license', 'Medical license', 'Cosmetology license'] as const

type DualField = 'treatmentUse' | 'retailDisplay'
type Answers = {
  practice: string
  services: string[]
  servicesOther: string
  license: string
  licenseNumber: string
  retail: string
  retailNumber: string
  rooms: string
  years: string
  treatmentUse: string
  retailDisplay: string
  volume: string
  name: string
  business: string
  email: string
  city: string
  website: string
  agreed: boolean
}

const TOTAL = QUESTIONS.length + 1

const EMPTY: Answers = {
  practice: '',
  services: [],
  servicesOther: '',
  license: '',
  licenseNumber: '',
  retail: '',
  retailNumber: '',
  rooms: '',
  years: '',
  treatmentUse: '',
  retailDisplay: '',
  volume: '',
  name: '',
  business: '',
  email: '',
  city: '',
  website: '',
  agreed: false,
}

function optionClass(selected: boolean) {
  return [
    'border px-4 py-3.5 text-left text-[14px] leading-snug transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ab8584]',
    selected
      ? 'border-[#ab8584] bg-[#f3eceb] text-[#2B2727]'
      : 'border-[#D6C3C2] bg-transparent text-[#2B2727] hover:border-[#ab8584]',
  ].join(' ')
}

function formatServices(services: string[], servicesOther: string) {
  return services
    .map(item => (item === 'Other' && servicesOther.trim() ? `Other · ${servicesOther.trim()}` : item))
    .join(', ')
}

export default function PracticeQuiz({ frame = 'card' }: { frame?: 'card' | 'rail' | 'plain' }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState<Answers>(EMPTY)
  const question = QUESTIONS[step]
  const contact = step === QUESTIONS.length
  const dualQuestion = question && 'dual' in question ? question : null

  function choose(option: string) {
    if (!question || dualQuestion) return
    if ('multiple' in question && question.multiple && question.id === 'services') {
      setAnswers(value => {
        const list = value.services
        const next = list.includes(option) ? list.filter(item => item !== option) : [...list, option]
        return {
          ...value,
          services: next,
          servicesOther: next.includes('Other') ? value.servicesOther : '',
        }
      })
      return
    }
    if (question.id === 'license') {
      const needsNumber = (LICENSE_WITH_NUMBER as readonly string[]).includes(option)
      setAnswers(value => ({
        ...value,
        license: option,
        licenseNumber: needsNumber ? value.licenseNumber : '',
      }))
      return
    }
    if (question.id === 'retail') {
      setAnswers(value => ({
        ...value,
        retail: option,
        retailNumber: option === 'Yes' ? value.retailNumber : '',
      }))
      return
    }
    if (question.id === 'practice' || question.id === 'rooms' || question.id === 'years' || question.id === 'volume') {
      setAnswers(value => ({ ...value, [question.id]: option }))
    }
  }

  function chooseDual(field: DualField, option: string) {
    setAnswers(value => ({ ...value, [field]: option }))
  }

  function selected(option: string) {
    if (!question || dualQuestion) return false
    if (question.id === 'services') return answers.services.includes(option)
    if (question.id === 'practice' || question.id === 'license' || question.id === 'retail' || question.id === 'rooms' || question.id === 'years' || question.id === 'volume') {
      return answers[question.id] === option
    }
    return false
  }

  const licenseNeedsNumber = (LICENSE_WITH_NUMBER as readonly string[]).includes(String(answers.license))
  const licenseStepReady = Boolean(answers.license) && (!licenseNeedsNumber || Boolean(answers.licenseNumber.trim()))
  const retailNeedsNumber = answers.retail === 'Yes'
  const retailStepReady = Boolean(answers.retail) && (!retailNeedsNumber || Boolean(answers.retailNumber.trim()))
  const placementStepReady = Boolean(answers.treatmentUse && answers.retailDisplay)
  const servicesNeedsOther = answers.services.includes('Other')
  const servicesStepReady = answers.services.length > 0 && (!servicesNeedsOther || Boolean(answers.servicesOther.trim()))

  const canContinue = done || sending
    ? false
    : contact
      ? Boolean(answers.name.trim() && answers.business.trim() && answers.email.includes('@') && answers.city.trim() && answers.agreed)
      : question?.id === 'license'
        ? licenseStepReady
        : question?.id === 'retail'
          ? retailStepReady
          : question?.id === 'placement'
            ? placementStepReady
            : question?.id === 'services'
              ? servicesStepReady
              : question && 'options' in question
                ? Boolean(answers[question.id as Exclude<typeof question.id, 'placement' | 'services'>])
                : false

  async function continueQuiz() {
    if (!canContinue) return
    if (contact) {
      setSending(true)
      setError('')
      try {
        const licenseLabel = String(answers.license)
        const licenseDetail = answers.licenseNumber.trim()
          ? `${licenseLabel} · ${answers.licenseNumber.trim()}`
          : licenseLabel
        const retailLabel = String(answers.retail)
        const retailDetail = answers.retailNumber.trim()
          ? `${retailLabel} · ${answers.retailNumber.trim()}`
          : retailLabel
        await submitSpaPartnership({
          name: answers.name.trim(),
          business: answers.business.trim(),
          email: answers.email.trim(),
          city: answers.city.trim(),
          website: answers.website.trim(),
          practice: String(answers.practice),
          services: formatServices(answers.services, answers.servicesOther),
          license: licenseDetail,
          retail: retailDetail,
          rooms: String(answers.rooms),
          years: String(answers.years),
          treatmentUse: answers.treatmentUse,
          retailDisplay: answers.retailDisplay,
          volume: String(answers.volume),
          agreed: answers.agreed,
        })
        setDone(true)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not send your application. Please try again.')
      } finally {
        setSending(false)
      }
      return
    }
    setStep(value => value + 1)
  }

  const fieldClass =
    'w-full border border-[#D6C3C2] bg-white px-3 py-2.5 text-sm text-[#2B2727] outline-none placeholder:text-[#A39E96] focus:border-[#ab8584]'

  const body = done ? (
    <div>
      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2B2727]/60 uppercase">Application received</p>
      <h3 className="mt-4 font-serif text-[clamp(1.7rem,2.8vw,2.15rem)] leading-snug font-normal tracking-[-0.02em]">
        Thank you. We will review the practice.
      </h3>
      <p className="mt-4 text-[15px] leading-relaxed text-[#2B2727]/70">
        A note comes back within 3–5 business days, to {answers.email}.
      </p>
    </div>
  ) : (
    <>
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2B2727]/60 uppercase">
          Question {String(step + 1).padStart(2, '0')} of {String(TOTAL).padStart(2, '0')}
        </p>
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2B2727]/60 uppercase">About 2 minutes</p>
      </div>
      <div className="mb-8 h-[2px] w-full overflow-hidden bg-[#D6C3C2]" aria-hidden="true">
        <div className="h-full bg-[#ab8584] transition-all duration-500 ease-out" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
      </div>
      <div aria-live="polite">
        {contact ? (
          <>
            <h3 className="mb-3 font-serif text-[clamp(1.7rem,2.8vw,2.15rem)] leading-snug font-normal tracking-[-0.02em]">
              Who should we contact about this application?
            </h3>
            <p className="mb-6 text-[13px] leading-relaxed text-[#2B2727]/60">
              Add a name, the practice, an email, and the city. The website can wait. We write back within 3–5 business days.
            </p>
            <div className="grid gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                  Full name
                  <input value={answers.name} onChange={event => setAnswers(value => ({ ...value, name: event.target.value }))} autoComplete="name" className={fieldClass} />
                </label>
                <label className="grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                  Practice name
                  <input value={answers.business} onChange={event => setAnswers(value => ({ ...value, business: event.target.value }))} autoComplete="organization" className={fieldClass} />
                </label>
              </div>
              <label className="grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                Email
                <input type="email" value={answers.email} onChange={event => setAnswers(value => ({ ...value, email: event.target.value }))} autoComplete="email" className={fieldClass} />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                  City
                  <input value={answers.city} onChange={event => setAnswers(value => ({ ...value, city: event.target.value }))} autoComplete="address-level2" className={fieldClass} />
                </label>
                <label className="grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                  Website
                  <input value={answers.website} onChange={event => setAnswers(value => ({ ...value, website: event.target.value }))} autoComplete="url" placeholder="Optional" className={fieldClass} />
                </label>
              </div>
              <label className="mt-1 flex items-start gap-3 text-[14px] leading-relaxed text-[#2B2727]/75">
                <input
                  type="checkbox"
                  checked={answers.agreed}
                  onChange={event => setAnswers(value => ({ ...value, agreed: event.target.checked }))}
                  className="mt-1 h-4 w-4 accent-[#ab8584]"
                />
                <span>I understand this application is reviewed before partner access is granted.</span>
              </label>
            </div>
          </>
        ) : dualQuestion ? (
          <>
            <h3 className="mb-3 font-serif text-[clamp(1.7rem,2.8vw,2.15rem)] leading-snug font-normal tracking-[-0.02em]">
              {dualQuestion.prompt}
            </h3>
            <p className="mb-6 text-[13px] leading-relaxed text-[#2B2727]/60">{dualQuestion.hint}</p>
            <div className="grid gap-6">
              {dualQuestion.dual.map(item => (
                <div key={item.id}>
                  <p className="mb-2.5 text-[14px] font-semibold leading-snug text-[#2B2727]">{item.prompt}</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {YES_NO.map(option => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => chooseDual(item.id, option)}
                        className={optionClass(answers[item.id] === option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : question && 'options' in question ? (
          <>
            <h3 className="mb-3 font-serif text-[clamp(1.7rem,2.8vw,2.15rem)] leading-snug font-normal tracking-[-0.02em]">
              {question.prompt}
            </h3>
            {'hint' in question && question.hint ? (
              <p className="mb-6 text-[13px] leading-relaxed text-[#2B2727]/60">{question.hint}</p>
            ) : (
              <div className="mb-6" />
            )}
            <div className={`grid gap-2.5 ${question.options.length > 4 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {question.options.map(option => (
                <button key={option} type="button" onClick={() => choose(option)} className={optionClass(selected(option))}>
                  {option}
                </button>
              ))}
            </div>
            {question.id === 'services' && servicesNeedsOther ? (
              <label className="mt-4 grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                Please describe
                <input
                  value={answers.servicesOther}
                  onChange={event => setAnswers(value => ({ ...value, servicesOther: event.target.value }))}
                  placeholder="Other services offered"
                  autoComplete="off"
                  className={fieldClass}
                />
              </label>
            ) : null}
            {question.id === 'license' && licenseNeedsNumber ? (
              <label className="mt-4 grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                License number
                <input
                  value={answers.licenseNumber}
                  onChange={event => setAnswers(value => ({ ...value, licenseNumber: event.target.value }))}
                  placeholder="Enter the license number"
                  autoComplete="off"
                  className={fieldClass}
                />
              </label>
            ) : null}
            {question.id === 'retail' && retailNeedsNumber ? (
              <label className="mt-4 grid gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#6D6A63] uppercase">
                Retail license number
                <input
                  value={answers.retailNumber}
                  onChange={event => setAnswers(value => ({ ...value, retailNumber: event.target.value }))}
                  placeholder="Enter the retail license number"
                  autoComplete="off"
                  className={fieldClass}
                />
              </label>
            ) : null}
          </>
        ) : null}
      </div>
      {error ? (
        <p className="mt-4 text-[13px] leading-relaxed text-[#9B4D4A]" role="alert">
          {error}
        </p>
      ) : null}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep(value => Math.max(0, value - 1))}
          disabled={step === 0 || sending}
          className="text-[13px] text-[#2B2727]/60 transition-colors hover:text-[#2B2727] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584] disabled:opacity-30"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={() => void continueQuiz()}
          disabled={!canContinue}
          className="bg-[#2B2727] px-6 py-3 text-[13px] tracking-wide text-[#fffdfa] transition-colors hover:bg-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584] disabled:opacity-40"
        >
          {contact ? (sending ? 'Sending…' : 'Submit application') : 'Continue →'}
        </button>
      </div>
    </>
  )

  const shell = 'border border-[#D6C3C2] bg-[#fffdfa] px-6 py-8 text-[#2B2727] md:px-9 md:py-10'

  if (frame === 'plain') {
    return <div className="px-6 py-8 text-[#252520] md:px-9 md:py-10">{body}</div>
  }

  if (frame === 'rail') {
    return (
      <div className={`${shell} grid gap-6 min-[700px]:grid-cols-[4.75rem_minmax(0,1fr)] min-[700px]:gap-8`}>
        <ol className="flex gap-2 min-[700px]:flex-col" aria-label="Application questions">
          {Array.from({ length: TOTAL }, (_, index) => {
            const current = !done && index === step
            const complete = done || index < step
            return (
              <li key={index}>
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border font-serif text-[13px] italic ${
                    current
                      ? 'border-[#ab8584] bg-[#f3eceb] text-[#2B2727]'
                      : complete
                        ? 'border-[#ab8584] text-[#ab8584]'
                        : 'border-[#D6C3C2] text-[#2B2727]/35'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            )
          })}
        </ol>
        <div>{body}</div>
      </div>
    )
  }

  return <div className={shell}>{body}</div>
}
