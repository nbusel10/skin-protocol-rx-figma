import { useState } from 'react'
import SocialLinks from './SocialLinks'
import { useSiteRoot } from './siteRoot'

const EXPLORE = [
  { href: '/shop', label: 'Shop' },
  { href: '#protocol', label: 'Build your protocol' },
  { href: '/our-story#our-story', label: 'Our story' },
  { href: '/spa-partners', label: 'Spa partners' },
  { href: '/contact', label: 'Contact' },
]

const LEARN = [
  { href: '/our-story#our-standards', label: 'Our standards' },
  { href: '/ingredient-glossary', label: 'Ingredient glossary' },
  { href: '/product-education', label: 'Product education' },
]

const PREVIEWS = [
  { href: '/designs/working-2/quiet-geometry', label: 'Quiet Geometry preview' },
  { href: '/designs/working-2/philosophy-frames', label: 'Image background motifs' },
  { href: '/designs/working-2/outcomes', label: 'Outcome sections' },
  { href: '/designs/working-2/proof-ideas', label: 'In place of outcomes' },
  { href: '/designs/working-2/quiz-coverage', label: 'Quiz coverage' },
  { href: '/designs/working-2/heroes', label: 'Hero sections' },
  { href: '/designs/working-2/apply-layouts', label: 'Apply layouts' },
]

export default function Footer({
  lighter = false,
  previews = false,
  onPreview,
}: {
  lighter?: boolean
  previews?: boolean
  onPreview?: (href: string) => void
}) {
  const site = useSiteRoot()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const explore = EXPLORE.map(item => {
    if (item.href === '/shop' && !lighter) return { ...item, href: site.shop }
    if (item.href === '#protocol' && !lighter) return { ...item, href: site.protocol }
    if (item.href === '/our-story#our-story' && !lighter) return { ...item, href: `${site.about}#our-story` }
    if (item.href === '/spa-partners') return { ...item, href: site.spa }
    if (item.href === '/contact') return { ...item, href: site.contact }
    return item
  })
  const learn = LEARN.map(item => {
    if (item.href === '/our-story#our-standards' && !lighter) return { ...item, href: `${site.about}#our-standards` }
    if (item.href === '/ingredient-glossary') return { ...item, href: site.glossary }
    if (item.href === '/product-education') return { ...item, href: site.education }
    return item
  })
  const eyebrow = lighter
    ? 'text-[11px] font-medium tracking-[0.16em] uppercase text-[#6D6A63]'
    : 'text-[13px] font-semibold tracking-[0.21em] uppercase text-[#ab8584]'

  return (
    <>
    <footer
      id="contact"
      className={`scroll-mt-28 border-t font-sans text-[#252520] ${lighter ? 'border-[#E7E2DC] bg-white' : 'border-[#D6CEC3] bg-[#FFFDFA]'}`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1.25fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="w-[16rem] max-w-full">
            <img src="/logo-brand.png" alt="Skin Protocol RX" className="mx-auto h-24 w-auto" />
            <p className="mt-5 text-[15px] leading-relaxed text-[#595750]">
              Family-owned in New York. Formulas with a purpose, from the lab to the treatment room.
            </p>
          </div>
        </div>

        <div>
          <p className={eyebrow}>Explore</p>
          <span aria-hidden="true" className="mt-3 block w-8 border-t border-[#ab8584]" />
          <ul className="mt-4 space-y-3">
            {explore.map(item => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-[#252520] transition-colors duration-200 hover:text-[#ab8584]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={eyebrow}>Learn</p>
          <span aria-hidden="true" className="mt-3 block w-8 border-t border-[#ab8584]" />
          <ul className="mt-4 space-y-3">
            {learn.map(item => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-[#252520] transition-colors duration-200 hover:text-[#ab8584]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={event => {
            event.preventDefault()
            if (email) setSent(true)
          }}
        >
          <p className={eyebrow}>Stay in touch</p>
          <span aria-hidden="true" className="mt-3 block w-8 border-t border-[#ab8584]" />
          <p className="mt-4 text-sm leading-relaxed text-[#595750]">Text or call</p>
          <a
            href="tel:+15164003584"
            className="mt-1 inline-block text-sm text-[#252520] transition-colors duration-200 hover:text-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584]"
          >
            516-400-3584
          </a>
          <p className="mt-5 text-sm leading-relaxed text-[#595750]">
            Skincare thoughts and product news, when there is something worth sharing.
          </p>
          {sent ? (
            <p className="mt-5 text-sm text-[#252520]">You are on the list.</p>
          ) : (
            <div className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={event => setEmail(event.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className={`w-full appearance-none border px-3 py-3 text-sm text-[#252520] shadow-none outline-none placeholder:text-[#A39E96] focus:border-[#ab8584] ${lighter ? 'border-[#E7E2DC] bg-[#FFFDFA]' : 'border-[#D6CEC3] bg-white'}`}
              />
              <button
                type="submit"
                className={
                  lighter
                    ? 'inline-flex items-center justify-center gap-1.5 border border-[#252520]/70 bg-transparent px-4 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#252520] transition-colors duration-200 hover:border-[#ab8584] hover:text-[#ab8584]'
                    : 'inline-flex items-center justify-center gap-1.5 bg-[#252520] px-4 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase text-white transition-colors duration-200 hover:bg-[#141412]'
                }
              >
                Join
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
        </form>
      </div>

      <div className={`border-t ${lighter ? 'border-[#E7E2DC]' : 'border-[#D6CEC3]'}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-[11px] tracking-[0.04em] text-[#6D6A63] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Skin Protocol RX</p>
          <SocialLinks
            className="flex items-center gap-4"
            iconClassName="text-[#6D6A63] transition-colors hover:text-[#ab8584]"
            strokeWidth={1.5}
          />
          <p>Cruelty-free · Never tested on animals · New York</p>
        </div>
      </div>
    </footer>
    {previews ? (
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#D6CEC3] bg-[#f5f0eb] px-6 py-3 font-sans md:px-[max(36px,8vw)]">
        {PREVIEWS.map(item => (
          <a
            key={item.href}
            href={item.href}
            onClick={event => {
              if (!onPreview) return
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
              event.preventDefault()
              onPreview(item.href)
            }}
            className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#6D6A63] underline-offset-4 hover:text-[#ab8584] hover:underline"
          >
            {item.label} →
          </a>
        ))}
      </div>
    ) : null}
    </>
  )
}
