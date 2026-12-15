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

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 3.5h2.2l1.1 2.8-1.6 1a10.8 10.8 0 0 0 4.9 4.9l1-1.6 2.8 1.1V14a1.5 1.5 0 0 1-1.6 1.5A12.9 12.9 0 0 1 6.5 5.1 1.5 1.5 0 0 1 8 3.5z"
      />
    </svg>
  )
}

function MessageIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path
        strokeLinejoin="round"
        d="M5.2 6.2h13.6a1.4 1.4 0 0 1 1.4 1.4v7.2a1.4 1.4 0 0 1-1.4 1.4H8.4L4.8 19.6v-3.4H5.2a1.4 1.4 0 0 1-1.4-1.4V7.6a1.4 1.4 0 0 1 1.4-1.4z"
      />
    </svg>
  )
}

export default function Footer({
  lighter = false,
}: {
  lighter?: boolean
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
  const sectionRule = lighter
    ? 'mt-4 border-t border-[#E7E2DC] pt-4 lg:mt-6 lg:border-0 lg:pt-0 desktop:mt-0'
    : 'mt-4 border-t border-[#D6CEC3] pt-4 lg:mt-6 lg:border-0 lg:pt-0 desktop:mt-0'
  const navLink = 'inline-block py-1 text-sm text-[#252520] transition-colors duration-200 hover:text-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584] lg:py-0.5 desktop:inline desktop:py-0'
  const contactLink = 'inline-flex min-h-10 items-center py-1 text-sm text-[#252520] transition-colors duration-200 hover:text-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584] lg:min-h-0 lg:py-0.5 desktop:py-0'
  const actionIcon = 'text-[#ab8584] transition-colors duration-200 group-hover:text-[#8E6367] group-focus-visible:text-[#8E6367]'
  const contactRule = lighter ? 'border-[#E7E2DC]' : 'border-[#D6CEC3]'

  return (
    <footer
      id="contact"
      className={`scroll-mt-28 border-t font-sans text-[#252520] ${lighter ? 'border-[#E7E2DC] bg-white' : 'border-[#D6CEC3] bg-[#FFFDFA]'}`}
    >
      <div className="mx-auto max-w-7xl px-6 py-6 md:py-8 lg:px-8 desktop:grid desktop:grid-cols-[1.3fr_1fr_1fr_1.25fr] desktop:gap-12 desktop:py-[52px]">
        <div>
          <div className="mx-auto w-full max-w-[450px] text-center desktop:mx-0 desktop:w-[16rem] desktop:max-w-full desktop:text-left">
            <img src="/logo-brand.png" alt="Skin Protocol RX, The Natural Prescription" className="mx-auto h-[4.725rem] w-auto md:h-[6.3rem] desktop:h-[8.7rem]" />
            <p className="mt-2 text-[15px] leading-relaxed text-[#595750] md:mt-2.5 desktop:mt-3">
              Family-owned and formulated in New York. Expertly crafted skincare with purpose.
            </p>
          </div>
        </div>

        <div className={`${sectionRule} desktop:contents`}>
          <div className="grid grid-cols-2 items-start gap-x-5 lg:grid-cols-[27fr_27fr_46fr] lg:gap-x-10 desktop:contents">
            <div className="min-w-0">
              <p className={eyebrow}>Explore</p>
              <span aria-hidden="true" className="mt-3 block w-8 border-t border-[#ab8584]" />
              <ul className="mt-2 space-y-0 lg:mt-2 lg:space-y-1 desktop:mt-4 desktop:space-y-2">
                {explore.map(item => (
                  <li key={item.href}>
                    <a href={item.href} className={navLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className={eyebrow}>Learn</p>
              <span aria-hidden="true" className="mt-3 block w-8 border-t border-[#ab8584]" />
              <ul className="mt-2 space-y-0 lg:mt-2 lg:space-y-1 desktop:mt-4 desktop:space-y-2">
                {learn.map(item => (
                  <li key={item.href}>
                    <a href={item.href} className={navLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`col-span-2 mt-4 min-w-0 border-t pt-4 text-center lg:col-span-1 lg:mt-0 lg:border-0 lg:pt-0 lg:text-left ${contactRule}`}>
              <p className={eyebrow}>Stay in touch</p>
              <span aria-hidden="true" className="mx-auto mt-3 block w-8 border-t border-[#ab8584] lg:mx-0" />
              <a href="tel:+15164003584" className={`mt-2 desktop:mt-4 ${contactLink}`}>
                516-400-3584
              </a>
              <div className="mt-0.5 flex flex-nowrap items-center justify-center lg:mt-1 lg:justify-start desktop:mt-2">
                <a href="tel:+15164003584" className={`group gap-1.5 pr-1 ${contactLink}`}>
                  <span className={actionIcon}>
                    <PhoneIcon />
                  </span>
                  Call Us
                </a>
                <span aria-hidden="true" className="mx-2 h-3.5 w-px shrink-0 bg-[#ab8584]/45" />
                <a href="sms:+15164003584" className={`group gap-1.5 pl-1 ${contactLink}`}>
                  <span className={actionIcon}>
                    <MessageIcon />
                  </span>
                  Text Us
                </a>
              </div>
              <form
                className={`mx-auto mt-4 w-full border-t pt-4 md:max-w-xl lg:mt-4 lg:max-w-none lg:pt-4 desktop:mt-5 desktop:pt-5 ${contactRule}`}
                onSubmit={event => {
                  event.preventDefault()
                  if (email) setSent(true)
                }}
              >
                <p className="text-center font-serif text-[17px] italic leading-snug text-[#ab8584] lg:text-left">Stay connected.</p>
                <p className="mt-2 text-center text-sm leading-relaxed text-[#595750] lg:text-left">
                  Thoughtful skincare insights, expert perspectives, and the latest from Skin Protocol Rx.
                </p>
                {sent ? (
                  <p className="mt-4 text-sm text-[#252520]">You are on the list.</p>
                ) : (
                  <div className="mt-3 flex w-full flex-col gap-2.5 desktop:mt-5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={event => setEmail(event.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className={`w-full min-w-0 appearance-none border px-3 py-3 text-sm text-[#252520] shadow-none outline-none placeholder:text-[#6D6A63] focus:border-[#ab8584] ${lighter ? 'border-[#E7E2DC] bg-[#FFFDFA]' : 'border-[#D6CEC3] bg-white'}`}
                    />
                    <button
                      type="submit"
                      className={
                        lighter
                          ? 'inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap border border-[#252520]/70 bg-transparent px-4 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#252520] transition-colors duration-200 hover:border-[#ab8584] hover:text-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584]'
                          : 'inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap bg-[#252520] px-4 py-3 text-[11px] font-semibold tracking-[0.1em] uppercase text-white transition-colors duration-200 hover:bg-[#141412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ab8584]'
                      }
                    >
                      Subscribe
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className={`border-t ${lighter ? 'border-[#E7E2DC]' : 'border-[#D6CEC3]'}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 py-5 text-center text-[11px] tracking-[0.04em] text-[#6D6A63] desktop:flex-row desktop:justify-between desktop:px-8 desktop:py-6 desktop:text-left">
          <p className="w-full min-w-0 desktop:w-auto">© {new Date().getFullYear()} Skin Protocol RX</p>
          <SocialLinks
            className="flex items-center gap-4"
            iconClassName="inline-flex p-1.5 text-[#6D6A63] transition-colors hover:text-[#ab8584] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ab8584] [&_svg]:h-[22px] [&_svg]:w-[22px] desktop:p-0"
            strokeWidth={1.5}
          />
          <p className="w-full min-w-0 text-balance desktop:w-auto">Cruelty-free · Created in New York.</p>
        </div>
      </div>
    </footer>
  )
}
