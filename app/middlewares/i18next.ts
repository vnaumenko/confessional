import { initReactI18next } from 'react-i18next';
import { createI18nextMiddleware } from 'remix-i18next/middleware';
import resources from '~/locales';
import { getSession, parseUser } from '~/session';

const supportedLanguages = Object.keys(resources);
const fallbackLanguage = supportedLanguages[0];
const languageIsSupported = (language?: string | null) =>
  language && supportedLanguages.includes(language) ? language : undefined;
const parseLanguageFromRequest = (request: Request) =>
  request.headers
    .get('Cookie')
    ?.split(';')
    .find((cookie) => cookie.trim().startsWith('language='))
    ?.split('=')[1] || undefined;

export const [i18nextMiddleware, getLocale, getInstance] =
  createI18nextMiddleware({
    detection: {
      supportedLanguages,
      fallbackLanguage,
      findLocale: async (request) => {
        let languageFromRequest = parseLanguageFromRequest(request);

        languageFromRequest = languageIsSupported(languageFromRequest);

        if (languageFromRequest) {
          return languageFromRequest;
        }

        const session = await getSession(request.headers.get('Cookie'));
        const user = session.get('user');

        let languageFromUser = user ? parseUser(user).language : undefined;

        languageFromUser = languageIsSupported(languageFromUser);

        if (languageFromUser) {
          return languageFromUser;
        }

        return fallbackLanguage;
      },
    },
    i18next: {
      resources,
      supportedLngs: supportedLanguages,
      fallbackLng: fallbackLanguage,
      ns: ['translation'],
    },
    plugins: [initReactI18next],
  });

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: typeof resources.en;
  }
}
