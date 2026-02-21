import { type MiddlewareFunction, redirect } from 'react-router';
import { ROUTES } from '~/routes';
import { getSession, parseUser, userContext } from '~/session';

export const authMiddleware: MiddlewareFunction<Response> = async ({
  request,
  context,
}) => {
  const session = await getSession(request.headers.get('Cookie'));
  const user = session.get('user');

  if (!user) {
    throw redirect(ROUTES.ENTRY);
  }

  context.set(userContext, parseUser(user));
};
