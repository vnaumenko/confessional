import type resources from '~/locales'

declare global {
  interface Window {
    __TRANSLATIONS__: {
      resources: typeof resources
      initialLanguage: string
    }
  }
}

export {}
