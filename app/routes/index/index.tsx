import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { href, Link } from 'react-router';
import { ClientOnly } from 'remix-utils/client-only';
import { getConversations } from '~/database';
import { ROUTES } from '~/routes';
import { userContext } from '~/session';
import { useTopBar } from '~/widgets/TopBar';
import type { Route } from './+types';

export const loader = async ({ context }: Route.LoaderArgs) => {
  const user = context.get(userContext);

  const { data, error } = await getConversations(user.id);

  return { conversations: data, error };
};

export default function Index({ loaderData }: Route.ComponentProps) {
  const { conversations, error } = loaderData;

  const { setTitle, setBackTo } = useTopBar();

  const { t } = useTranslation();

  useEffect(() => {
    // Устанавливаем заголовок для этой страницы
    setTitle(t('welcome'));
    // Скрываем кнопку назад на главной странице
    setBackTo();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-4">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        <Link
          to={href(ROUTES.CHAT)}
          className="block w-full bg-button-color hover:bg-button-color-hover text-white font-medium py-3 px-4 rounded-lg mb-6 text-center transition-colors duration-200 shadow-sm"
        >
          + {t('createConversation')}
        </Link>
        <div className="space-y-3">
          {conversations && conversations.length > 0 ? (
            conversations.map((conversation) => (
              <Link
                key={conversation.id}
                to={href(ROUTES.CHAT, { id: conversation.id })}
                className="block bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-gray-900 font-medium text-lg">
                      {conversation.title}
                    </h3>
                    <div className="flex flex-col items-start mt-1">
                      <ClientOnly>
                        {() => (
                          <p className="text-gray-500 text-sm">
                            {new Date(
                              conversation.createdAt,
                            ).toLocaleDateString()}
                          </p>
                        )}
                      </ClientOnly>
                      <p className="text-gray-400 text-xs">
                        ID: {conversation.id}
                      </p>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Пока нет чатов
              </h3>
              <p className="text-gray-500">
                Создайте свой первый чат, нажав кнопку выше
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
