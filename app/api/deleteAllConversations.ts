import { deleteAllConversations } from '~/database';
import { getSession, parseUser } from '~/session';
import type { Route } from './+types/deleteAllConversations';

export const action = async ({ request }: Route.ActionArgs) => {
  const session = await getSession(request.headers.get('Cookie'));
  const user = session.get('user');

  if (!user) {
    return {
      ok: false,
      error: 'User not found',
    };
  }

  const parsedUser = parseUser(user);

  await deleteAllConversations({
    userId: parsedUser.id,
  });

  return {
    ok: true,
  };
};
