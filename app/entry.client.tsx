import { init, setDebug } from '@tma.js/sdk-react';
import i18next from 'i18next';
import I18nextBrowserLanguageDetector from 'i18next-browser-languagedetector';
import Fetch from 'i18next-fetch-backend';
import { StrictMode, startTransition } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { HydratedRouter } from 'react-router/dom';

startTransition(async () => {
  try {
    init();

    setDebug(import.meta.env.DEV);

    await i18next
      .use(initReactI18next)
      .use(Fetch)
      .use(I18nextBrowserLanguageDetector)
      .init({
        fallbackLng: 'en',
        ns: ['translation'],
        detection: { order: ['htmlTag'] },
        backend: { loadPath: '/__api/locale/{{lng}}/{{ns}}' },
      });

    hydrateRoot(
      document,
      <I18nextProvider i18n={i18next}>
        <StrictMode>
          <HydratedRouter />
        </StrictMode>
      </I18nextProvider>,
    );
  } catch (e) {
    console.error(e);
  }
});
