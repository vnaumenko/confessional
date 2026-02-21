import { invoice } from '@tma.js/sdk-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { href } from 'react-router';
import { ClientOnly } from 'remix-utils/client-only';
import { useChangeLanguage, useRootLoaderData } from '~/hooks';
import { ROUTES } from '~/routes';
import {
  AndroidDeviceDataViewer,
  LaunchParamsViewer,
  ThemeParamsViewer,
} from '~/ui';
import { useTopBar } from '~/widgets/TopBar';

export default function Profile() {
  const { setTitle, setBackTo } = useTopBar();

  const { t, i18n } = useTranslation();
  const { supportedLanguages } = useRootLoaderData();
  const changeLanguage = useChangeLanguage();

  useEffect(() => {
    setTitle(t('profile.title'));
    setBackTo(ROUTES.INDEX);
  }, [setTitle, setBackTo, t, i18n.language]);

  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteAllChats = async () => {
    if (!confirm(t('profile.deleteAllChatsConfirm'))) {
      return;
    }

    setIsDeleting(true);
    try {
      const endpoint = href('/__api/delete-all-conversations');
      const response = await fetch(endpoint, {
        method: 'POST',
      });

      if (response.ok) {
        alert(t('profile.deleteAllChatsSuccess'));
        window.location.href = href(ROUTES.INDEX);
      } else {
        alert(t('profile.deleteAllChatsError'));
      }
    } catch {
      alert(t('profile.deleteAllChatsError'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <button
        type="button"
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
        onClick={async () => {
          const endpoint = href('/__api/create-invoice');
          const response = await fetch(endpoint, {
            method: 'POST',
          });

          const data = await response.json();

          console.log('invoice link', data.invoiceLink);

          // Opening via URL:
          invoice
            .openUrl(data.invoiceLink)
            .then(console.log)
            .catch(console.log);
        }}
      >
        Оплатить
      </button>
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Language Selector */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            {t('profile.language')}
          </h2>
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            {supportedLanguages.map((language) => (
              <option value={language} key={language}>
                {t(
                  `languages.${
                    language
                    // biome-ignore lint/suspicious/noExplicitAny: dynamic key
                  }` as any,
                )}
              </option>
            ))}
          </select>
        </div>

        {/* Delete All Chats Button */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            {t('profile.deleteAllChats')}
          </h2>
          <button
            type="button"
            onClick={handleDeleteAllChats}
            disabled={isDeleting}
            className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md disabled:cursor-not-allowed"
          >
            {isDeleting ? '...' : t('profile.deleteAllChats')}
          </button>
        </div>

        <ClientOnly>
          {() => (
            <div className="grid gap-4 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {t('profile.telegramData')}
              </h2>

              <LaunchParamsViewer />
              <AndroidDeviceDataViewer />
              <ThemeParamsViewer />
            </div>
          )}
        </ClientOnly>
      </div>
    </div>
  );
}
