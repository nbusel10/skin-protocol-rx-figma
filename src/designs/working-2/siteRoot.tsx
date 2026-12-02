import { createContext, useContext, type ReactNode } from 'react'

export type SitePaths = {
  root: string
  about: string
  shop: string
  protocol: string
  spa: string
  contact: string
  track: string
  glossary: string
  education: string
  product: (id: string) => string
  shopStep: (step: string | number) => string
}

const WORKING: SitePaths = {
  root: '/designs/working-2',
  about: '/designs/working-2/about',
  shop: '/designs/working-2/shop',
  protocol: '/designs/working-2/protocol',
  spa: '/designs/working-2/spa-partners',
  contact: '/designs/working-2/contact',
  track: '/designs/working-2/track-order',
  glossary: '/designs/working-2/ingredient-glossary',
  education: '/designs/working-2/product-education',
  product: id => `/designs/working-2/product/${id}`,
  shopStep: step => `/designs/working-2/shop?step=${step}`,
}

const SiteRootContext = createContext<SitePaths>(WORKING)

export function SiteRootProvider({ root, children }: { root: string; children: ReactNode }) {
  const paths: SitePaths = root === WORKING.root
    ? WORKING
    : {
        root,
        about: `${root}/about`,
        shop: `${root}/shop`,
        protocol: `${root}/protocol`,
        spa: `${root}/spa-partners`,
        contact: `${root}/contact`,
        track: `${root}/track-order`,
        glossary: `${root}/ingredient-glossary`,
        education: `${root}/product-education`,
        product: id => `${root}/product/${id}`,
        shopStep: step => `${root}/shop?step=${step}`,
      }
  return <SiteRootContext.Provider value={paths}>{children}</SiteRootContext.Provider>
}

export function useSiteRoot() {
  return useContext(SiteRootContext)
}
