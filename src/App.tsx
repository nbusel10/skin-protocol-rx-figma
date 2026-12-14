import { useState, useEffect, useLayoutEffect, useCallback, useRef, type ComponentType, type ReactNode } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollIndicator from './components/ScrollIndicator'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductDetail from './pages/ProductDetail'
import ProtocolBuilder from './pages/ProtocolBuilder'
import OurStory from './pages/OurStory'
import StandardsSectionPreview from './pages/StandardsSectionPreview'
import SpaPartners from './pages/SpaPartners'
import IngredientGlossary from './pages/IngredientGlossary'
import ProductEducation from './pages/ProductEducation'
import AnnouncementBarV2 from './v2/components/AnnouncementBar'
import HeaderV2 from './v2/components/Header'
import FooterV2 from './v2/components/Footer'
import HomePageV2 from './v2/pages/HomePage'
import ShopPageV2 from './v2/pages/ShopPage'
import ProductDetailV2 from './v2/pages/ProductDetail'
import ProtocolBuilderV2 from './v2/pages/ProtocolBuilder'
import OurStoryV2 from './v2/pages/OurStory'
import StandardsSectionPreviewV2 from './v2/pages/StandardsSectionPreview'
import PhilosophySectionPreviewV2 from './v2/pages/PhilosophySectionPreview'
import SkinConcernSectionPreviewV2 from './v2/pages/SkinConcernSectionPreview'
import StorySectionPreviewV2 from './v2/pages/StorySectionPreview'
import SpaPartnersV2 from './v2/pages/SpaPartners'
import IngredientGlossaryV2 from './v2/pages/IngredientGlossary'
import ProductEducationV2 from './v2/pages/ProductEducation'
import PickerPage from './designs/picker/PickerPage'
import DesignSite from './designs/DesignSite'
import DesignTabs from './designs/DesignTabs'
import WorkingHomePage from './designs/working/HomePage'
import WorkingHeader from './designs/working/Header'
import WorkingFooter from './designs/working/Footer'
import WorkingHeroBackgroundPreview from './designs/working/HeroBackgroundPreview'
import WorkingPhilosophyFramePreview from './designs/working/PhilosophyFramePreview'
import QuietGeometryPreview from './designs/working/QuietGeometryPreview'
import OutcomeSectionPreview from './designs/working/OutcomeSectionPreview'
import QuizCoveragePreview from './designs/working/QuizCoveragePreview'
import HeroSectionPreview from './designs/working/HeroSectionPreview'
import ApplyLayoutsPreview from './designs/working/ApplyLayoutsPreview'
import WorkingProtocolPage from './designs/working/ProtocolPage'
import ProtocolRefinePreview from './designs/working/ProtocolRefinePreview'
import WorkingAboutPage from './designs/working/AboutPage'
import WorkingSpaPartnersPage from './designs/working/SpaPartnersPage'
import WorkingContactPage from './designs/working/ContactPage'
import WorkingTrackOrderPage from './designs/working/TrackOrderPage'
import WorkingIngredientGlossaryPage from './designs/working/IngredientGlossaryPage'
import WorkingProductEducationPage from './designs/working/ProductEducationPage'
import OutcomesDecorationPreview from './designs/working/OutcomesDecorationPreview'
import ProofIdeasPreview from './designs/working/ProofIdeasPreview'
import WorkingProductPage from './designs/working/ProductPage'
import WorkingShopPage from './designs/working/ShopPage'
import { SiteRootProvider } from './designs/working/siteRoot'
import Working2HomePage from './designs/working-2/HomePage'
import Working2Header from './designs/working-2/Header'
import Working2Footer from './designs/working-2/Footer'
import Working2HeroBackgroundPreview from './designs/working-2/HeroBackgroundPreview'
import Working2PhilosophyFramePreview from './designs/working-2/PhilosophyFramePreview'
import Working2QuietGeometryPreview from './designs/working-2/QuietGeometryPreview'
import Working2OutcomeSectionPreview from './designs/working-2/OutcomeSectionPreview'
import Working2QuizCoveragePreview from './designs/working-2/QuizCoveragePreview'
import Working2HeroSectionPreview from './designs/working-2/HeroSectionPreview'
import Working2ApplyLayoutsPreview from './designs/working-2/ApplyLayoutsPreview'
import Working2ProtocolPage from './designs/working-2/ProtocolPage'
import Working2ProtocolRefinePreview from './designs/working-2/ProtocolRefinePreview'
import Working2AboutPage from './designs/working-2/AboutPage'
import Working2SpaPartnersPage from './designs/working-2/SpaPartnersPage'
import Working2ContactPage from './designs/working-2/ContactPage'
import Working2TrackOrderPage from './designs/working-2/TrackOrderPage'
import Working2IngredientGlossaryPage from './designs/working-2/IngredientGlossaryPage'
import Working2ProductEducationPage from './designs/working-2/ProductEducationPage'
import Working2ProofIdeasPreview from './designs/working-2/ProofIdeasPreview'
import Working2ProductPage from './designs/working-2/ProductPage'
import Working2ShopPage from './designs/working-2/ShopPage'
import { SiteRootProvider as Working2SiteRootProvider } from './designs/working-2/siteRoot'
import './designs/palette/palette.css'
import { isDesignId, type DesignId, type DesignPage, type GalleryTarget } from './designs/shared'
import { PRODUCTS } from './data'
import { loadQuizSession, protocolFromSession } from './lib/quizSession'

type Page = 'home' | 'shop' | 'protocol' | 'story' | 'spa' | 'product' | 'glossary' | 'education'
type Version = 'v1' | 'v2'
type Design = '' | 'picker' | 'working' | 'working-2' | 'lighter' | DesignId
type WorkingDesign = 'working' | 'working-2'

function isWorkingDesign(design: string): design is WorkingDesign {
  return design === 'working' || design === 'working-2'
}

function workingBase(design: WorkingDesign): string {
  return design === 'working-2' ? '/designs/working-2' : '/designs/working'
}

function withoutTrailingSlash(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path
}

type RouteState = {
  page: Page
  productId: string
  shopStep: string
  hash: string
  preview: string
  version: Version
  design: Design
  designPage: DesignPage
}

const ORIGINAL_PREFIX = '/original'
const ROSE_PREFIX = '/rose'

const PAGE_TITLES: Record<Page, string> = {
  home: 'Skin Protocol RX',
  shop: 'Shop | Skin Protocol RX',
  product: 'Product | Skin Protocol RX',
  protocol: 'Build Your Protocol | Skin Protocol RX',
  story: 'Our Story | Skin Protocol RX',
  spa: 'Spa Partners | Skin Protocol RX',
  glossary: 'Ingredient Glossary | Skin Protocol RX',
  education: 'Product Education | Skin Protocol RX',
}

function normalizeBase(): string {
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base === '/' ? '' : base
}

function route(page: Page, extras: Partial<Omit<RouteState, 'page'>> = {}): RouteState {
  return { page, productId: '', shopStep: '', hash: '', preview: '', version: 'v2', design: '', designPage: 'home', ...extras }
}

/** Previews that are their own screen, not a page shared across design tabs. */
const SOLO_PREVIEWS = new Set([
  'hero-backgrounds',
  'philosophy-frames',
  'quiet-geometry',
  'outcomes',
  'proof-ideas',
  'quiz-coverage',
  'heroes',
  'apply-layouts',
  'protocol-refine',
  'outcomes-decor',
])

type Place = {
  page: Page
  productId: string
  shopStep: string
  hash: string
  preview: string
  designPage: DesignPage
  scrollY: number
}

const BLANK_PLACE: Place = {
  page: 'home',
  productId: '',
  shopStep: '',
  hash: '',
  preview: '',
  designPage: 'home',
  scrollY: 0,
}

function isPortable(design: Design, preview: string): boolean {
  if (design === 'lighter' || design === 'picker') return false
  return !SOLO_PREVIEWS.has(preview)
}

function placeFromRoute(state: RouteState, scrollY = 0): Place {
  return {
    page: state.page,
    productId: state.productId,
    shopStep: state.shopStep,
    hash: state.hash,
    preview: state.preview,
    designPage: state.designPage,
    scrollY,
  }
}

/** Identity of the screen, ignoring which design tab is showing it. */
function placeSignature(place: Place): string {
  if (place.preview === 'protocol' || place.page === 'protocol') return 'protocol'
  if (place.preview === 'about' || (place.page === 'story' && place.preview !== 'standards')) return `story:${place.hash}`
  if (place.preview === 'spa' || place.page === 'spa') return `spa:${place.hash}`
  if (place.preview === 'contact') return 'contact'
  if (place.preview === 'track') return 'track'
  if (place.page === 'shop' || place.designPage === 'shop') return `shop:${place.shopStep}`
  if ((place.page === 'product' || place.designPage === 'product') && place.productId) return `product:${place.productId}`
  if (place.page === 'glossary') return 'glossary'
  if (place.page === 'education') return 'education'
  if (place.preview === 'standards') return 'standards'
  if (place.preview === 'philosophy' || place.preview === 'concerns' || place.preview === 'story-section') return place.preview
  if (!place.preview && place.page === 'home') return 'home'
  return `other:${place.page}:${place.preview}`
}

function projectWorking(place: Place, design: WorkingDesign = 'working'): RouteState {
  const shared = { design, version: 'v2' as const }
  if (place.page === 'shop' || place.designPage === 'shop') {
    return route('shop', { ...shared, designPage: 'shop', shopStep: place.shopStep })
  }
  if ((place.page === 'product' || place.designPage === 'product') && place.productId) {
    return route('product', { ...shared, designPage: 'product', productId: place.productId })
  }
  if (place.preview === 'protocol' || place.page === 'protocol') {
    return route('home', { ...shared, designPage: 'home', preview: 'protocol' })
  }
  if (place.preview === 'about' || (place.page === 'story' && place.preview !== 'standards')) {
    return route('home', { ...shared, designPage: 'home', preview: 'about', hash: place.hash })
  }
  if (place.preview === 'spa' || place.page === 'spa') {
    return route('home', { ...shared, designPage: 'home', preview: 'spa', hash: place.hash })
  }
  if (place.preview === 'contact') {
    return route('home', { ...shared, designPage: 'home', preview: 'contact' })
  }
  if (place.preview === 'track') {
    return route('home', { ...shared, designPage: 'home', preview: 'track' })
  }
  if (place.page === 'glossary') {
    return route('glossary', { ...shared })
  }
  if (place.page === 'education') {
    return route('education', { ...shared })
  }
  return route('home', { ...shared, designPage: 'home' })
}

function projectDesign(design: DesignId, place: Place): RouteState {
  if (place.page === 'shop' || place.designPage === 'shop') {
    return route('shop', { design, designPage: 'shop', shopStep: place.shopStep, version: 'v2' })
  }
  if ((place.page === 'product' || place.designPage === 'product') && place.productId) {
    return route('product', { design, designPage: 'product', productId: place.productId, version: 'v2' })
  }
  return route('home', { design, designPage: 'home', version: 'v2' })
}

function projectVersion(version: Version, place: Place): RouteState {
  if (place.preview === 'protocol' || place.page === 'protocol') return route('protocol', { version })
  if (place.preview === 'about' || (place.page === 'story' && place.preview !== 'standards')) {
    return route('story', { hash: place.hash, version })
  }
  if (place.preview === 'standards') return route('story', { preview: 'standards', version })
  if (place.page === 'shop' || place.designPage === 'shop') return route('shop', { shopStep: place.shopStep, version })
  if ((place.page === 'product' || place.designPage === 'product') && place.productId) {
    return route('product', { productId: place.productId, version })
  }
  if (place.preview === 'spa' || place.page === 'spa') return route('spa', { version })
  if (place.page === 'glossary' || place.page === 'education') return route(place.page, { version })
  if (version === 'v2' && (place.preview === 'philosophy' || place.preview === 'concerns' || place.preview === 'story-section')) {
    return route('home', { preview: place.preview, version })
  }
  return route('home', { version })
}

function projectGallery(target: GalleryTarget, place: Place): RouteState | 'leave' {
  if (target === 'quiz-coverage') {
    return route('home', { design: 'working', designPage: 'home', preview: 'quiz-coverage', version: 'v2' })
  }
  if (target === 'protocol-refine') {
    return route('home', { design: 'working', designPage: 'home', preview: 'protocol-refine', version: 'v2' })
  }
  if (target === 'protocol') return 'leave'
  if (target === 'lighter') return route('home', { design: 'lighter', designPage: 'home', version: 'v2' })
  if (target === 'original') return projectVersion('v1', place)
  if (target === 'rose') return projectVersion('v2', place)
  if (target === 'working') return projectWorking(place, 'working')
  if (target === 'working-2') return projectWorking(place, 'working-2')
  if (isDesignId(target)) return projectDesign(target, place)
  return route('home', { design: 'working', designPage: 'home', version: 'v2' })
}

function comparableUrl(url: string): string {
  const hashAt = url.indexOf('#')
  const hash = hashAt >= 0 ? url.slice(hashAt) : ''
  const beforeHash = hashAt >= 0 ? url.slice(0, hashAt) : url
  const queryAt = beforeHash.indexOf('?')
  const query = queryAt >= 0 ? beforeHash.slice(queryAt) : ''
  const path = (queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash).replace(/\/$/, '') || '/'
  return `${path}${query}${hash}`
}

function urlsMatch(next: RouteState): boolean {
  const nextUrl = comparableUrl(toUrl(next.page, next.productId, next.shopStep, next.hash, next.preview, next.version, next.design, next.designPage))
  const here = comparableUrl(`${window.location.pathname}${window.location.search}${window.location.hash}`)
  return nextUrl === here
}

function anchorHash(next: Pick<RouteState, 'page' | 'preview' | 'design' | 'hash'>) {
  if (isWorkingDesign(next.design) && (next.preview === 'about' || next.preview === 'spa')) return next.hash || ''
  if (next.page === 'story' && next.preview !== 'standards') return next.hash || ''
  return ''
}

function splitVersion(pathname: string): { version: Version; path: string } {
  const base = normalizeBase()
  let path = pathname
  if (base && path.startsWith(base)) path = path.slice(base.length) || '/'
  if (!path.startsWith('/')) path = `/${path}`
  if (path === ORIGINAL_PREFIX || path.startsWith(`${ORIGINAL_PREFIX}/`)) {
    const rest = path.slice(ORIGINAL_PREFIX.length) || '/'
    return { version: 'v1', path: rest.startsWith('/') ? rest : `/${rest}` }
  }
  return { version: 'v2', path }
}

function pagePath(page: Page, productId = '', shopStep = '', hash = '', preview = ''): string {
  if (preview === 'standards') return '/our-standards-preview'
  if (preview === 'philosophy') return '/philosophy-preview'
  if (preview === 'concerns') return '/skin-concern-preview'
  if (preview === 'story-section') return '/our-story-section-preview'
  if (preview === 'outcomes-decor') return '/outcomes-preview'
  const path =
    page === 'home' ? '/' :
    page === 'shop' ? '/shop' :
    page === 'product' ? `/product/${encodeURIComponent(productId || 'unknown')}` :
    page === 'protocol' ? '/protocol' :
    page === 'story' ? '/our-story' :
    page === 'spa' ? '/spa-partners' :
    page === 'glossary' ? '/ingredient-glossary' :
    '/product-education'
  const query = page === 'shop' && shopStep ? `?step=${encodeURIComponent(shopStep)}` : ''
  const fragment = page === 'story' && hash ? `#${hash.replace(/^#/, '')}` : ''
  if (path === '/') return `/${query}${fragment}`
  return `${path}${query}${fragment}`
}

function toUrl(
  page: Page,
  productId = '',
  shopStep = '',
  hash = '',
  preview = '',
  version: Version = 'v2',
  design: Design = '',
  designPage: DesignPage = 'home',
): string {
  const base = normalizeBase()
  if (design === 'picker') return `${base}/designs`
  if (design === 'lighter') return `${base}/designs/lighter`
  if (isWorkingDesign(design)) {
    const root = workingBase(design)
    if (page === 'product' && productId) return `${base}${root}/product/${encodeURIComponent(productId)}`
    if (page === 'shop') {
      const query = shopStep ? `?step=${encodeURIComponent(shopStep)}` : ''
      return `${base}${root}/shop${query}`
    }
    if (preview === 'hero-backgrounds') return `${base}${root}/hero-backgrounds`
    if (preview === 'philosophy-frames') return `${base}${root}/philosophy-frames`
    if (preview === 'quiet-geometry') return `${base}${root}/quiet-geometry`
    if (preview === 'outcomes') return `${base}${root}/outcomes`
    if (preview === 'proof-ideas') return `${base}${root}/proof-ideas`
    if (preview === 'quiz-coverage') return `${base}${root}/quiz-coverage`
    if (preview === 'heroes') return `${base}${root}/heroes`
    if (preview === 'apply-layouts') return `${base}${root}/apply-layouts`
    if (preview === 'protocol') return `${base}${root}/protocol`
    if (preview === 'protocol-refine') return `${base}${root}/protocol-refine`
    if (preview === 'about') {
      const fragment = hash ? `#${hash.replace(/^#/, '')}` : ''
      return design === 'working' ? `${base}/about${fragment}` : `${base}${root}/about${fragment}`
    }
    if (preview === 'spa') {
      const fragment = hash ? `#${hash.replace(/^#/, '')}` : ''
      return `${base}${root}/spa-partners${fragment}`
    }
    if (preview === 'contact') return design === 'working' ? `${base}/contact` : `${base}${root}/contact`
    if (preview === 'track') return design === 'working' ? `${base}/track-order` : `${base}${root}/track-order`
    if (page === 'glossary') return `${base}${root}/ingredient-glossary`
    if (page === 'education') return `${base}${root}/product-education`
    if (design === 'working') return base || '/'
    return `${base}${root}`
  }
  if (isDesignId(design)) {
    const root = `${base}/designs/${design}`
    if (designPage === 'shop') return `${root}/shop`
    if (designPage === 'product') return `${root}/product/${encodeURIComponent(productId || 'unknown')}`
    return root
  }
  let path = pagePath(page, productId, shopStep, hash, preview)
  if (version === 'v1') {
    path = path === '/' ? ORIGINAL_PREFIX : `${ORIGINAL_PREFIX}${path}`
  } else if (path === '/') {
    path = ROSE_PREFIX
  }
  return `${base}${path}`
}

function parseWorkingLocation(
  path: string,
  design: WorkingDesign,
  shopStep: string,
  storyHash: string,
): RouteState | null {
  const base = workingBase(design)
  const normalized = withoutTrailingSlash(path)
  let rest = ''
  if (design === 'working' && (normalized === '/about' || normalized === '/contact' || normalized === '/track-order')) {
    rest = normalized
  } else if (normalized === base) {
    rest = ''
  } else if (normalized.startsWith(`${base}/`)) {
    rest = normalized.slice(base.length)
  } else {
    return null
  }

  const shared = { design, version: 'v2' as const }
  if (rest === '') return route('home', { ...shared, designPage: 'home' })
  if (rest === '/shop') return route('shop', { ...shared, designPage: 'shop', shopStep })
  const product = rest.match(/^\/product\/([^/]+)$/)
  if (product) {
    return route('product', {
      ...shared,
      designPage: 'product',
      productId: decodeURIComponent(product[1]),
    })
  }
  if (rest === '/ingredient-glossary') return route('glossary', { ...shared })
  if (rest === '/product-education') return route('education', { ...shared })
  if (rest === '/about') return route('home', { ...shared, designPage: 'home', preview: 'about', hash: storyHash })
  if (rest === '/spa-partners') return route('home', { ...shared, designPage: 'home', preview: 'spa', hash: storyHash })
  if (rest === '/contact') return route('home', { ...shared, designPage: 'home', preview: 'contact' })
  if (rest === '/track-order') return route('home', { ...shared, designPage: 'home', preview: 'track' })

  const previews: Record<string, string> = {
    'hero-backgrounds': 'hero-backgrounds',
    'philosophy-frames': 'philosophy-frames',
    'quiet-geometry': 'quiet-geometry',
    outcomes: 'outcomes',
    'proof-ideas': 'proof-ideas',
    'quiz-coverage': 'quiz-coverage',
    heroes: 'heroes',
    'apply-layouts': 'apply-layouts',
    protocol: 'protocol',
    'protocol-refine': 'protocol-refine',
  }
  const preview = previews[rest.slice(1)]
  if (preview) return route('home', { ...shared, designPage: 'home', preview })
  return route('home', { ...shared, designPage: 'home' })
}

function parseLocation(pathname: string, search = '', hash = ''): RouteState {
  const { version, path: rawPath } = splitVersion(pathname)
  let path = rawPath
  const shopStep = new URLSearchParams(search).get('step') || ''
  const storyHash = hash.replace(/^#/, '')

  if (path === '/designs' || path === '/designs/') return route('home', { design: 'picker', version: 'v2' })
  if (path === '/designs/lighter' || path === '/designs/lighter/' || path === '/designs/working/lighter' || path === '/designs/working/lighter/') {
    return route('home', { design: 'lighter', designPage: 'home', version: 'v2' })
  }
  path = path.replace(/^\/designs\/(?:palette|white)(?=\/|$)/, '/designs/working')
  const working2Route = parseWorkingLocation(path, 'working-2', shopStep, storyHash)
  if (working2Route) return working2Route
  const workingRoute = parseWorkingLocation(path, 'working', shopStep, storyHash)
  if (workingRoute) return workingRoute
  const designMatch = path.match(/^\/designs\/([a-z]+)(\/.*)?$/)
  if (designMatch && isDesignId(designMatch[1])) {
    const id = designMatch[1]
    const rest = designMatch[2] || ''
    if (rest === '' || rest === '/') return route('home', { design: id, designPage: 'home', version: 'v2' })
    if (rest === '/shop' || rest === '/shop/') return route('shop', { design: id, designPage: 'shop', version: 'v2' })
    const designProduct = rest.match(/^\/product\/([^/]+)\/?$/)
    if (designProduct) {
      return route('product', {
        design: id,
        designPage: 'product',
        productId: decodeURIComponent(designProduct[1]),
        version: 'v2',
      })
    }
    return route('home', { design: id, designPage: 'home', version: 'v2' })
  }

  if (path === ROSE_PREFIX || path === `${ROSE_PREFIX}/`) return route('home', { version: 'v2' })
  if (path === '/' || path === '') return route('home', { design: 'working', designPage: 'home', version: 'v2' })
  if (path === '/shop') return route('shop', { shopStep, version })
  if (path === '/protocol') return route('protocol', { version })
  if (path === '/our-story') return route('story', { hash: storyHash, version })
  if (path === '/our-standards-preview') return route('story', { preview: 'standards', version })
  if (path === '/philosophy-preview') return route('home', { preview: 'philosophy', version: 'v2' })
  if (path === '/skin-concern-preview') return route('home', { preview: 'concerns', version: 'v2' })
  if (path === '/our-story-section-preview') return route('home', { preview: 'story-section', version: 'v2' })
  if (path === '/outcomes-preview' || path === '/outcomes-preview/') return route('home', { preview: 'outcomes-decor', version: 'v2' })
  if (path === '/spa-partners') return route('spa', { version })
  if (path === '/ingredient-glossary') return route('glossary', { version })
  if (path === '/product-education') return route('education', { version })

  const productMatch = path.match(/^\/product\/([^/]+)\/?$/)
  if (productMatch) {
    return route('product', { productId: decodeURIComponent(productMatch[1]), version })
  }

  return route('home', { version })
}

function applyDocumentTitle(
  page: Page,
  productId: string,
  preview = '',
  version: Version = 'v2',
  design: Design = '',
  designPage: DesignPage = 'home',
) {
  if (design === 'picker') {
    document.title = 'Designs | Skin Protocol RX'
    return
  }
  if (design === 'lighter') {
    document.title = 'Lighter | Skin Protocol RX'
    return
  }
  if (isWorkingDesign(design)) {
    if (page === 'product' && productId) {
      const product = PRODUCTS.find(item => item.id === productId)
      document.title = `${product?.name || 'Product'} | Skin Protocol RX`
      return
    }
    if (page === 'shop') {
      document.title = 'Explore the Collection | Skin Protocol RX'
      return
    }
    if (page === 'glossary') {
      document.title = 'Ingredient Glossary | Skin Protocol RX'
      return
    }
    if (page === 'education') {
      document.title = 'Product Education | Skin Protocol RX'
      return
    }
    const siteLabel = design === 'working-2' ? 'Working 2' : 'Working'
    document.title =
      preview === 'hero-backgrounds'
        ? `Hero Background Explorations | ${siteLabel} | Skin Protocol RX`
        : preview === 'philosophy-frames'
          ? `Philosophy Frame Explorations | ${siteLabel} | Skin Protocol RX`
          : preview === 'quiet-geometry'
            ? `Quiet Geometry Preview | ${siteLabel} | Skin Protocol RX`
            : preview === 'outcomes'
              ? `Outcome Sections | ${siteLabel} | Skin Protocol RX`
              : preview === 'proof-ideas'
                ? `In Place of Outcomes | ${siteLabel} | Skin Protocol RX`
              : preview === 'quiz-coverage'
                ? `Quiz Coverage | ${siteLabel} | Skin Protocol RX`
                : preview === 'heroes'
                  ? `Hero Sections | ${siteLabel} | Skin Protocol RX`
                  : preview === 'apply-layouts'
                    ? `Apply Layouts | ${siteLabel} | Skin Protocol RX`
                  : preview === 'protocol'
                    ? `Build Your Protocol | ${siteLabel} | Skin Protocol RX`
                    : preview === 'protocol-refine'
                      ? `Build Your Protocol Refine | ${siteLabel} | Skin Protocol RX`
                    : preview === 'about'
                      ? `About Us | ${siteLabel} | Skin Protocol RX`
                      : preview === 'spa'
                        ? `Spa Partners | ${siteLabel} | Skin Protocol RX`
                        : preview === 'contact'
                          ? 'Contact | Skin Protocol RX'
                          : preview === 'track'
                            ? 'Track Your Order | Skin Protocol RX'
                            : design === 'working'
                              ? 'Skin Protocol RX'
                              : `${siteLabel} | Skin Protocol RX`
    return
  }
  if (isDesignId(design)) {
    const label = design === 'clear' ? 'Clear' : design === 'grove' ? 'Grove' : design === 'boutique' ? 'Boutique' : design === 'luxe' ? 'Luxury Editorial' : 'Skin Ritual'
    if (designPage === 'product' && productId) {
      const product = PRODUCTS.find(item => item.id === productId)
      document.title = `${product?.name || 'Product'} | ${label}`
      return
    }
    if (designPage === 'shop') {
      document.title = `Collection | ${label}`
      return
    }
    document.title = `${label} | Skin Protocol RX`
    return
  }
  if (preview === 'standards') {
    document.title = 'Our Standards Layouts | Skin Protocol RX'
    return
  }
  if (preview === 'philosophy') {
    document.title = 'Our Philosophy Layouts | Skin Protocol RX'
    return
  }
  if (preview === 'concerns') {
    document.title = 'Shop by Skin Concern Layouts | Skin Protocol RX'
    return
  }
  if (preview === 'story-section') {
    document.title = 'Our Story Layouts | Skin Protocol RX'
    return
  }
  if (preview === 'outcomes-decor') {
    document.title = 'Outcomes Section — Design Explorations | Skin Protocol RX'
    return
  }
  if (page === 'product' && productId) {
    const product = PRODUCTS.find(p => p.id === productId)
    document.title = `${product?.name || 'Product'} | Skin Protocol RX`
    return
  }
  if (version === 'v2' && page === 'shop') {
    document.title = 'Explore the Collection | Skin Protocol RX'
    return
  }
  document.title = PAGE_TITLES[page]
}

function getInitialRoute(): RouteState {
  if (typeof window === 'undefined') return route('home')
  return parseLocation(window.location.pathname, window.location.search, window.location.hash)
}

/** Set while jumping to the top so the remembered scroll position is not overwritten with 0. */
let suppressPlaceScroll = false

/** Instant jump to top. Smooth scroll fights layout swaps and focused footer buttons. */
function scrollToTop() {
  suppressPlaceScroll = true
  const active = document.activeElement
  if (active instanceof HTMLElement && active !== document.body) active.blur()
  window.scrollTo(0, 0)
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
  suppressPlaceScroll = false
}

type WorkingSiteBundle = {
  root: string
  SiteRootProvider: ComponentType<{ root: string; children: ReactNode }>
  Header: ComponentType<{ lighter?: boolean }>
  Footer: ComponentType<{ lighter?: boolean; previews?: boolean; onPreview?: (href: string) => void }>
  HomePage: ComponentType<{ quietGeometry?: boolean; lighter?: boolean }>
  HeroBackgroundPreview: ComponentType
  PhilosophyFramePreview: ComponentType
  QuietGeometryPreview: ComponentType
  OutcomeSectionPreview: ComponentType
  ProofIdeasPreview: ComponentType
  QuizCoveragePreview: ComponentType
  HeroSectionPreview: ComponentType
  ApplyLayoutsPreview: ComponentType
  ProtocolPage: ComponentType<{ onViewProduct: (id: string) => void }>
  ProtocolRefinePreview: ComponentType<{ onViewProduct: (id: string) => void }>
  AboutPage: ComponentType<{ hash?: string }>
  SpaPartnersPage: ComponentType<{ hash?: string }>
  ContactPage: ComponentType
  TrackOrderPage: ComponentType
  IngredientGlossaryPage: ComponentType
  ProductEducationPage: ComponentType
  ProductPage: ComponentType<{
    productId: string
    onHome: () => void
    onCollection: () => void
    onViewProduct: (id: string) => void
  }>
  ShopPage: ComponentType<{ initialStep?: string; onViewProduct: (id: string) => void }>
}

const workingBundle: WorkingSiteBundle = {
  root: '/',
  SiteRootProvider,
  Header: WorkingHeader,
  Footer: WorkingFooter,
  HomePage: WorkingHomePage,
  HeroBackgroundPreview: WorkingHeroBackgroundPreview,
  PhilosophyFramePreview: WorkingPhilosophyFramePreview,
  QuietGeometryPreview,
  OutcomeSectionPreview,
  ProofIdeasPreview,
  QuizCoveragePreview,
  HeroSectionPreview,
  ApplyLayoutsPreview,
  ProtocolPage: WorkingProtocolPage,
  ProtocolRefinePreview,
  AboutPage: WorkingAboutPage,
  SpaPartnersPage: WorkingSpaPartnersPage,
  ContactPage: WorkingContactPage,
  TrackOrderPage: WorkingTrackOrderPage,
  IngredientGlossaryPage: WorkingIngredientGlossaryPage,
  ProductEducationPage: WorkingProductEducationPage,
  ProductPage: WorkingProductPage,
  ShopPage: WorkingShopPage,
}

const working2Bundle: WorkingSiteBundle = {
  root: '/designs/working-2',
  SiteRootProvider: Working2SiteRootProvider,
  Header: Working2Header,
  Footer: Working2Footer,
  HomePage: Working2HomePage,
  HeroBackgroundPreview: Working2HeroBackgroundPreview,
  PhilosophyFramePreview: Working2PhilosophyFramePreview,
  QuietGeometryPreview: Working2QuietGeometryPreview,
  OutcomeSectionPreview: Working2OutcomeSectionPreview,
  ProofIdeasPreview: Working2ProofIdeasPreview,
  QuizCoveragePreview: Working2QuizCoveragePreview,
  HeroSectionPreview: Working2HeroSectionPreview,
  ApplyLayoutsPreview: Working2ApplyLayoutsPreview,
  ProtocolPage: Working2ProtocolPage,
  ProtocolRefinePreview: Working2ProtocolRefinePreview,
  AboutPage: Working2AboutPage,
  SpaPartnersPage: Working2SpaPartnersPage,
  ContactPage: Working2ContactPage,
  TrackOrderPage: Working2TrackOrderPage,
  IngredientGlossaryPage: Working2IngredientGlossaryPage,
  ProductEducationPage: Working2ProductEducationPage,
  ProductPage: Working2ProductPage,
  ShopPage: Working2ShopPage,
}

export default function App() {
  const initial = getInitialRoute()
  const [page, setPage] = useState<Page>(initial.page)
  const [productId, setProductId] = useState<string>(initial.productId)
  const [shopStep, setShopStep] = useState(initial.shopStep)
  const [storyHash, setStoryHash] = useState(initial.hash)
  const [preview, setPreview] = useState(initial.preview)
  const [version, setVersion] = useState<Version>(initial.version)
  const [design, setDesign] = useState<Design>(initial.design)
  const [designPage, setDesignPage] = useState<DesignPage>(initial.designPage)
  const [cartCount, setCartCount] = useState(0)
  const scrollPlan = useRef<'top' | 'keep'>('top')
  const pendingScroll = useRef(0)
  // True after a design-tab switch until the visitor opens a page themselves.
  // A tab that has no equivalent screen must not replace the page being carried.
  const tabShadow = useRef(false)
  const stickyRef = useRef<Place>(
    isPortable(initial.design, initial.preview) ? placeFromRoute(initial) : BLANK_PLACE,
  )
  // Each working site remembers its own page + scroll so tab switches restore in place.
  const workingPlacesRef = useRef<Record<WorkingDesign, Place>>({
    working:
      initial.design === 'working' && isPortable(initial.design, initial.preview)
        ? placeFromRoute(initial)
        : { ...BLANK_PLACE },
    'working-2':
      initial.design === 'working-2' && isPortable(initial.design, initial.preview)
        ? placeFromRoute(initial)
        : { ...BLANK_PLACE },
  })
  // Quiz answers live in the protocol page. Keep that page mounted after the first visit
  // so opening a product and coming back returns to the same results.
  const [protocolSeen, setProtocolSeen] = useState(initial.page === 'protocol')
  const protocolLive = protocolSeen || page === 'protocol'

  const applyRoute = useCallback((next: RouteState, mode: 'push' | 'replace' | 'none') => {
    scrollPlan.current = 'top'
    tabShadow.current = false
    setPage(next.page)
    setProductId(next.page === 'product' ? next.productId : '')
    setShopStep(next.page === 'shop' ? (next.shopStep || '') : '')
    setStoryHash(anchorHash(next))
    setPreview(next.preview || '')
    setVersion(next.version || 'v2')
    setDesign(next.design || '')
    setDesignPage(next.designPage || 'home')
    applyDocumentTitle(next.page, next.productId, next.preview, next.version, next.design, next.designPage)
    if (mode === 'none') return
    const url = toUrl(next.page, next.productId, next.shopStep, next.hash, next.preview, next.version, next.design, next.designPage)
    const state = route(next.page, {
      productId: next.productId,
      shopStep: next.shopStep || '',
      hash: next.hash || '',
      preview: next.preview || '',
      version: next.version || 'v2',
      design: next.design || '',
      designPage: next.designPage || 'home',
    })
    if (mode === 'replace') window.history.replaceState(state, '', url)
    else window.history.pushState(state, '', url)
  }, [])

  const navigate = useCallback((p: Page, id?: string) => {
    const currentVersion = (window.history.state as RouteState | null)?.version
      || (window.location.pathname.includes('/original') ? 'v1' : 'v2')
    if (p === 'story' && id === 'standards-preview') {
      scrollToTop()
      applyRoute(route('story', { preview: 'standards', version: currentVersion }), 'push')
      return
    }
    const next = route(p, {
      productId: p === 'product' ? (id || '') : '',
      shopStep: p === 'shop' ? (id || '') : '',
      hash: p === 'story' ? (id || '') : '',
      version: currentVersion,
    })
    if (!next.hash) scrollToTop()
    applyRoute(next, 'push')
  }, [applyRoute])

  const switchVersion = useCallback(() => {
    const nextVersion: Version = version === 'v1' ? 'v2' : 'v1'
    const leavingRevisionPreview = (preview === 'philosophy' || preview === 'concerns' || preview === 'story-section') && nextVersion === 'v1'
    scrollToTop()
    applyRoute(route(leavingRevisionPreview ? 'home' : page, {
      productId: leavingRevisionPreview ? '' : productId,
      shopStep: leavingRevisionPreview ? '' : shopStep,
      hash: leavingRevisionPreview ? '' : storyHash,
      preview: leavingRevisionPreview ? '' : preview,
      version: nextVersion,
    }), 'push')
  }, [applyRoute, page, productId, shopStep, storyHash, preview, version])

  const openPicker = useCallback(() => {
    scrollToTop()
    applyRoute(route('home', { design: 'picker', designPage: 'home', version: 'v2' }), 'push')
  }, [applyRoute])

  const carriedPlace = useCallback((): Place => {
    const live: Place = {
      page,
      productId,
      shopStep,
      hash: storyHash,
      preview,
      designPage,
      scrollY: typeof window === 'undefined' ? 0 : window.scrollY,
    }
    if (isPortable(design, preview)) {
      if (tabShadow.current && placeSignature(live) !== placeSignature(stickyRef.current)) return stickyRef.current
      return live
    }
    if (design === 'lighter' && placeSignature(stickyRef.current) === 'home') {
      return { ...stickyRef.current, scrollY: live.scrollY }
    }
    return stickyRef.current
  }, [page, productId, shopStep, storyHash, preview, design, designPage])

  const snapshotWorkingPlace = useCallback((): Place => ({
    page,
    productId,
    shopStep,
    hash: storyHash,
    preview,
    designPage,
    scrollY: typeof window === 'undefined' ? 0 : window.scrollY,
  }), [page, productId, shopStep, storyHash, preview, designPage])

  const openGalleryTarget = useCallback((target: GalleryTarget, carry = true) => {
    if (isWorkingDesign(design) && isPortable(design, preview)) {
      workingPlacesRef.current[design] = snapshotWorkingPlace()
    }

    if (target === 'working' || target === 'working-2') {
      const remembered = carry ? workingPlacesRef.current[target] : { ...BLANK_PLACE }
      if (!carry) workingPlacesRef.current[target] = { ...BLANK_PLACE }
      const next = projectWorking(remembered, target)
      if (urlsMatch(next)) return
      applyRoute(next, 'push')
      if (carry) {
        scrollPlan.current = 'keep'
        pendingScroll.current = remembered.scrollY
      } else {
        scrollToTop()
      }
      return
    }

    const place = carry ? carriedPlace() : BLANK_PLACE
    if (carry) stickyRef.current = place
    const next = projectGallery(target, place)
    if (next === 'leave') {
      window.location.assign(`${normalizeBase()}/designs/the-protocol.html`)
      return
    }
    if (urlsMatch(next)) return

    const nextPlace = placeFromRoute(next)
    const keep = carry && placeSignature(place) === placeSignature(nextPlace)
    if (!keep) scrollToTop()
    applyRoute(next, 'push')
    if (carry) tabShadow.current = true
    if (keep) {
      scrollPlan.current = 'keep'
      pendingScroll.current = place.scrollY
    }
  }, [applyRoute, carriedPlace, design, preview, snapshotWorkingPlace])

  const galleryHref = useCallback((target: GalleryTarget) => {
    if (target === 'working' || target === 'working-2') {
      const place =
        design === target && isPortable(design, preview)
          ? snapshotWorkingPlace()
          : workingPlacesRef.current[target]
      const next = projectWorking(place, target)
      return toUrl(next.page, next.productId, next.shopStep, next.hash, next.preview, next.version, next.design, next.designPage)
    }
    const next = projectGallery(target, carriedPlace())
    if (next === 'leave') return `${normalizeBase()}/designs/the-protocol.html`
    return toUrl(next.page, next.productId, next.shopStep, next.hash, next.preview, next.version, next.design, next.designPage)
  }, [carriedPlace, design, preview, snapshotWorkingPlace])

  const openWorkingHome = useCallback(() => {
    const site: WorkingDesign = design === 'working-2' ? 'working-2' : 'working'
    scrollToTop()
    applyRoute(route('home', { design: site, designPage: 'home', version: 'v2' }), 'push')
  }, [applyRoute, design])

  const openWorkingProduct = useCallback((id: string) => {
    const site: WorkingDesign = design === 'working-2' ? 'working-2' : 'working'
    scrollToTop()
    applyRoute(route('product', {
      design: site,
      designPage: 'product',
      productId: id,
      version: 'v2',
    }), 'push')
  }, [applyRoute, design])

  const openWorkingShop = useCallback((step?: string) => {
    const site: WorkingDesign = design === 'working-2' ? 'working-2' : 'working'
    scrollToTop()
    applyRoute(route('shop', {
      design: site,
      designPage: 'shop',
      shopStep: step || '',
      version: 'v2',
    }), 'push')
  }, [applyRoute, design])

  const openWorkingProtocol = useCallback(() => {
    const site: WorkingDesign = design === 'working-2' ? 'working-2' : 'working'
    scrollToTop()
    applyRoute(route('home', { design: site, designPage: 'home', preview: 'protocol', version: 'v2' }), 'replace')
    const saved = loadQuizSession()
    if (!saved?.done || !protocolFromSession(saved)) return
    const current = window.history.state as unknown
    const base = current && typeof current === 'object' ? current as Record<string, unknown> : {}
    window.history.replaceState({ ...base, sprxProtocolResults: true }, '')
  }, [applyRoute, design])

  const navigateDesign = useCallback((nextPage: DesignPage, id?: string) => {
    if (!isDesignId(design)) return
    scrollToTop()
    applyRoute(route(nextPage === 'product' ? 'product' : nextPage === 'shop' ? 'shop' : 'home', {
      design,
      designPage: nextPage,
      productId: nextPage === 'product' ? (id || '') : '',
      version: 'v2',
    }), 'push')
  }, [applyRoute, design])

  useEffect(() => {
    if (page === 'protocol') setProtocolSeen(true)
  }, [page])

  // After the new page commits, pin scroll at the top before paint (skip in-page story hashes).
  // Design-tab switches that stay on the same screen restore the previous scroll instead.
  useLayoutEffect(() => {
    if (scrollPlan.current === 'keep') {
      const y = pendingScroll.current
      const restore = () => window.scrollTo(0, y)
      restore()
      let second = 0
      const frame = requestAnimationFrame(() => {
        restore()
        second = requestAnimationFrame(restore)
      })
      return () => {
        cancelAnimationFrame(frame)
        cancelAnimationFrame(second)
      }
    }
    if (storyHash && (!design || (isWorkingDesign(design) && (preview === 'about' || preview === 'spa')))) return
    scrollToTop()
    const frame = requestAnimationFrame(() => scrollToTop())
    return () => cancelAnimationFrame(frame)
  }, [page, productId, shopStep, preview, storyHash, version, design, designPage])

  useEffect(() => {
    if (!isPortable(design, preview)) return
    const current = placeSignature({ page, productId, shopStep, hash: storyHash, preview, designPage, scrollY: 0 })
    if (tabShadow.current && current !== placeSignature(stickyRef.current)) return
    const remember = () => {
      if (suppressPlaceScroll) return
      const place: Place = {
        page,
        productId,
        shopStep,
        hash: storyHash,
        preview,
        designPage,
        scrollY: window.scrollY,
      }
      stickyRef.current = place
      if (isWorkingDesign(design)) workingPlacesRef.current[design] = place
    }
    remember()
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [page, productId, shopStep, storyHash, preview, design, designPage])

  useEffect(() => {
    if (design !== 'lighter') return
    const remember = () => {
      if (suppressPlaceScroll) return
      if (placeSignature(stickyRef.current) !== 'home') return
      stickyRef.current = { ...stickyRef.current, scrollY: window.scrollY }
    }
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [design])

  // Sync initial URL + browser back/forward
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const current = parseLocation(window.location.pathname, window.location.search, window.location.hash)
    applyRoute(current, 'replace')

    const onPopState = (event: PopStateEvent) => {
      scrollPlan.current = 'top'
      tabShadow.current = false
      const state = event.state as RouteState | null
      const next = state?.page
        ? route(state.page, {
            productId: state.productId || '',
            shopStep: state.shopStep || '',
            hash: state.hash || '',
            preview: state.preview || '',
            version: state.version || 'v2',
            design: state.design || '',
            designPage: state.designPage || 'home',
          })
        : parseLocation(window.location.pathname, window.location.search, window.location.hash)
      setPage(next.page)
      setProductId(next.page === 'product' ? next.productId : '')
      setShopStep(next.page === 'shop' ? next.shopStep : '')
      setStoryHash(anchorHash(next))
      setPreview(next.preview || '')
      setVersion(next.version || 'v2')
      setDesign(next.design || '')
      setDesignPage(next.designPage || 'home')
      applyDocumentTitle(next.page, next.productId, next.preview, next.version, next.design, next.designPage)
      const chapterAnchor = isWorkingDesign(next.design) && (next.preview === 'about' || next.preview === 'spa') && Boolean(next.hash)
      if (!chapterAnchor && (!next.hash || next.design)) scrollToTop()
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [applyRoute])

  const isV2 = version === 'v2'
  const Bar = isV2 ? AnnouncementBarV2 : AnnouncementBar
  const Top = isV2 ? HeaderV2 : Header
  const Bottom = isV2 ? FooterV2 : Footer
  const Home = isV2 ? HomePageV2 : HomePage
  const Detail = isV2 ? ProductDetailV2 : ProductDetail
  const Protocol = isV2 ? ProtocolBuilderV2 : ProtocolBuilder
  const Story = isV2 ? OurStoryV2 : OurStory
  const Standards = isV2 ? StandardsSectionPreviewV2 : StandardsSectionPreview
  const Spa = isV2 ? SpaPartnersV2 : SpaPartners
  const Glossary = isV2 ? IngredientGlossaryV2 : IngredientGlossary
  const Education = isV2 ? ProductEducationV2 : ProductEducation

  if (design === 'picker') {
    return <PickerPage onOpen={target => openGalleryTarget(target, false)} />
  }

  if (design === 'lighter') {
    return (
      <div className="theme-clear min-h-screen bg-white">
        <DesignTabs current="lighter" onOpen={openGalleryTarget} hrefFor={galleryHref} />
        <WorkingHeader lighter />
        <main className="overflow-x-hidden">
          <WorkingHomePage lighter />
        </main>
        <WorkingFooter lighter />
      </div>
    )
  }

  if (design === 'working' || design === 'working-2') {
    const site = design === 'working-2' ? working2Bundle : workingBundle
    const SiteRoot = site.SiteRootProvider
    const SiteHeader = site.Header
    const SiteFooter = site.Footer
    const SiteHome = site.HomePage
    const SiteProduct = site.ProductPage
    const SiteShop = site.ShopPage
    const SiteHeroBackgrounds = site.HeroBackgroundPreview
    const SitePhilosophyFrames = site.PhilosophyFramePreview
    const SiteQuietGeometry = site.QuietGeometryPreview
    const SiteOutcomes = site.OutcomeSectionPreview
    const SiteProofIdeas = site.ProofIdeasPreview
    const SiteQuizCoverage = site.QuizCoveragePreview
    const SiteHeroes = site.HeroSectionPreview
    const SiteApplyLayouts = site.ApplyLayoutsPreview
    const SiteProtocol = site.ProtocolPage
    const SiteProtocolRefine = site.ProtocolRefinePreview
    const SiteAbout = site.AboutPage
    const SiteSpa = site.SpaPartnersPage
    const SiteContact = site.ContactPage
    const SiteTrack = site.TrackOrderPage
    const SiteGlossary = site.IngredientGlossaryPage
    const SiteEducation = site.ProductEducationPage
    const workingPreview = (
      preview === 'hero-backgrounds' ||
      preview === 'philosophy-frames' ||
      preview === 'quiet-geometry' ||
      preview === 'outcomes' ||
      preview === 'proof-ideas' ||
      preview === 'quiz-coverage' ||
      preview === 'heroes' ||
      preview === 'apply-layouts'
    )
    return (
      <SiteRoot root={site.root}>
      <div className="theme-clear min-h-screen palette-site white-site">
        {!workingPreview && <SiteHeader />}
        <main className="overflow-x-hidden">
          {page === 'product' ? (
            <SiteProduct
              key={productId}
              productId={productId}
              onHome={openWorkingHome}
              onCollection={() => openWorkingShop()}
              onViewProduct={openWorkingProduct}
            />
          ) : page === 'shop' ? (
            <SiteShop
              key={shopStep || 'all'}
              initialStep={shopStep}
              onViewProduct={openWorkingProduct}
            />
          ) : preview === 'hero-backgrounds' ? (
            <SiteHeroBackgrounds />
          ) : preview === 'philosophy-frames' ? (
            <SitePhilosophyFrames />
          ) : preview === 'quiet-geometry' ? (
            <SiteQuietGeometry />
          ) : preview === 'outcomes' ? (
            <SiteOutcomes />
          ) : preview === 'proof-ideas' ? (
            <SiteProofIdeas />
          ) : preview === 'quiz-coverage' ? (
            <SiteQuizCoverage />
          ) : preview === 'heroes' ? (
            <SiteHeroes />
          ) : preview === 'apply-layouts' ? (
            <SiteApplyLayouts />
          ) : preview === 'protocol' ? (
            <SiteProtocol onViewProduct={openWorkingProduct} />
          ) : preview === 'protocol-refine' ? (
            <SiteProtocolRefine onViewProduct={openWorkingProduct} />
          ) : preview === 'about' ? (
            <SiteAbout hash={storyHash} />
          ) : preview === 'spa' ? (
            <SiteSpa hash={storyHash} />
          ) : preview === 'contact' ? (
            <SiteContact />
          ) : preview === 'track' ? (
            <SiteTrack />
          ) : page === 'glossary' ? (
            <SiteGlossary />
          ) : page === 'education' ? (
            <SiteEducation />
          ) : (
            <SiteHome />
          )}
        </main>
        {!workingPreview && (
          <SiteFooter
            previews={page !== 'product' && page !== 'glossary' && page !== 'education' && !preview}
            onPreview={href => {
              scrollToTop()
              applyRoute(parseLocation(href), 'push')
            }}
          />
        )}
      </div>
      </SiteRoot>
    )
  }

  if (preview === 'outcomes-decor') {
    return <OutcomesDecorationPreview />
  }

  if (isDesignId(design)) {
    return (
      <DesignSite
        key={design}
        id={design}
        page={designPage}
        productId={productId}
        onNavigate={navigateDesign}
        onPicker={openPicker}
        onOpen={openGalleryTarget}
        hrefFor={galleryHref}
      />
    )
  }

  return (
    <div className={isV2 ? 'theme-v2 min-h-screen bg-ivory' : 'min-h-screen bg-white'}>
      <div className="sticky top-0 z-50">
        <DesignTabs pinned={false} current={isV2 ? 'rose' : 'original'} onOpen={openGalleryTarget} hrefFor={galleryHref} />
        <Bar />
        <Top currentPage={page} onNavigate={navigate} cartCount={cartCount} />
      </div>

      <main>
        {page === 'home' && preview !== 'philosophy' && preview !== 'concerns' && preview !== 'story-section' && <Home onNavigate={navigate} />}
        {preview === 'philosophy' && <PhilosophySectionPreviewV2 onNavigate={navigate} />}
        {preview === 'concerns' && <SkinConcernSectionPreviewV2 onNavigate={navigate} />}
        {preview === 'story-section' && <StorySectionPreviewV2 onNavigate={navigate} />}
        {page === 'shop' && isV2 && <ShopPageV2 onNavigate={navigate} initialStep={shopStep} />}
        {page === 'shop' && !isV2 && <ShopPage onNavigate={navigate} />}
        {page === 'product' && <Detail productId={productId} onNavigate={navigate} />}
        {protocolLive && (
          <div hidden={page !== 'protocol'}>
            <Protocol onNavigate={navigate} onAddToCart={(count) => setCartCount(c => c + count)} />
          </div>
        )}
        {preview === 'standards' && <Standards onNavigate={navigate} />}
        {page === 'story' && preview !== 'standards' && <Story onNavigate={navigate} scrollToId={storyHash || undefined} />}
        {page === 'spa' && <Spa onNavigate={navigate} />}
        {page === 'glossary' && <Glossary onNavigate={navigate} />}
        {page === 'education' && <Education onNavigate={navigate} />}
      </main>

      <Bottom
        onNavigate={navigate}
        compareLabel={isV2 ? 'View original design' : 'View revision'}
        onCompare={switchVersion}
        onDesigns={openPicker}
      />
      <ScrollIndicator />
    </div>
  )
}
