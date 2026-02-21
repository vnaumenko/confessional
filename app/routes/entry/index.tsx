import { parse, validate } from '@tma.js/init-data-node';
import { retrieveRawInitData } from '@tma.js/sdk-react';
import { useEffect, useRef, useState } from 'react';
import {
  data,
  Form,
  redirect,
  useActionData,
  useNavigation,
} from 'react-router';
import { ClientOnly } from 'remix-utils/client-only';
import { initUser } from '~/database';
import { ROUTES } from '~/routes';
import { commitSession, getSession } from '~/session';
import type { Route } from './+types';

export const loader = async ({ request }: Route.LoaderArgs) => {
  const session = await getSession(request.headers.get('Cookie'));

  const user = session.get('user');

  if (user) {
    return redirect(ROUTES.INDEX);
  }
};

export const action = async ({ request }: { request: Request }) => {
  const formData = await request.formData();
  const characterId = formData.get('characterId') as string;
  const rawInitData = formData.get('rawInitData') as string;

  if (!characterId || !rawInitData) {
    return data({ error: 'Авторизация не удалась' }, { status: 400 });
  }

  validate(rawInitData, process.env.BOT_SECRET_TOKEN ?? '');

  const { user: parsedUser } = parse(rawInitData);

  if (!parsedUser) {
    return data({ error: 'Пользователь не найден' }, { status: 400 });
  }

  const { data: user, error } = await initUser({
    parsedUser,
    characterId,
  });

  if (error) {
    throw data(
      { error },
      {
        status: 500,
      },
    );
  }

  if (!user) {
    throw data(
      {
        error: 'Пользователь не найден',
      },
      { status: 500 },
    );
  }

  const session = await getSession(request.headers.get('Cookie'));

  session.set('user', JSON.stringify(user));

  // Коммитим сессию и делаем редирект
  return redirect(ROUTES.INDEX, {
    headers: {
      'Set-Cookie': await commitSession(session),
    },
  });
};

type Character = {
  id: string;
  name: string;
  description: string;
  emoji: string;
};

const characters: Character[] = [
  {
    id: 'alex',
    name: 'Александр',
    description: 'Мудрый философ',
    emoji: '🧙‍♂️',
  },
  {
    id: 'maria',
    name: 'Мария',
    description: 'Добрая целительница',
    emoji: '👩‍⚕️',
  },
  {
    id: 'dmitry',
    name: 'Дмитрий',
    description: 'Отважный воин',
    emoji: '⚔️',
  },
  {
    id: 'elena',
    name: 'Елена',
    description: 'Таинственная волшебница',
    emoji: '🔮',
  },
];

export default function Entry() {
  const [selectedCharacter, setSelectedCharacter] = useState<string>('elena');
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const submitRef = useRef<HTMLButtonElement>(null);

  const isSubmitting = navigation.state === 'submitting';

  useEffect(() => {
    setTimeout(() => {
      // submitRef.current?.click();
    }, 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-2xl w-full border border-white/20">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Добро пожаловать в Исповедальню
          </h1>
          <p className="text-white/80 text-lg">
            Выберите своего персонажа для начала путешествия
          </p>
        </div>

        <Form method="post" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {characters.map((character) => (
              <button
                key={character.id}
                type="button"
                onClick={() => setSelectedCharacter(character.id)}
                className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                  selectedCharacter === character.id
                    ? 'border-yellow-400 bg-yellow-400/20 scale-105'
                    : 'border-white/30 bg-white/5 hover:bg-white/10 hover:border-white/50'
                }`}
              >
                <div className="text-4xl mb-3">{character.emoji}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {character.name}
                </h3>
                <p className="text-white/70 text-sm">{character.description}</p>
              </button>
            ))}
          </div>

          <input type="hidden" name="characterId" value={selectedCharacter} />
          <input type="hidden" name="redirectTo" value={ROUTES.INDEX} />
          <ClientOnly>
            {() => (
              <input
                type="hidden"
                name="rawInitData"
                value={retrieveRawInitData()}
              />
            )}
          </ClientOnly>

          {actionData?.error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-200 text-center">{actionData.error}</p>
            </div>
          )}

          <button
            type="submit"
            ref={submitRef}
            disabled={!selectedCharacter || isSubmitting}
            className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
              selectedCharacter && !isSubmitting
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105 shadow-lg'
                : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Входим...' : 'Войти'}
          </button>
        </Form>
      </div>
    </div>
  );
}
