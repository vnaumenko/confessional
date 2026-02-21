import { createContext, createCookieSessionStorage } from 'react-router';
import type { User } from '~/types';
import type { SessionData, SessionFlashData } from './types';

const { getSession, commitSession, destroySession } =
  createCookieSessionStorage<SessionData, SessionFlashData>({
    cookie: {
      name: '__session',
      domain: process.env.HOSTNAME || undefined,
      httpOnly: true,
      maxAge: 60 * 30, // 30 minutes
      path: '/',
      sameSite: 'lax',
      secrets: [process.env.SESSION_SECRET || 's3cret1'],
      secure: process.env.NODE_ENV === 'production',
    },
  });

const parseUser = (user: string): User => JSON.parse(user);

const userContext = createContext<User>({} as User);

export { getSession, commitSession, destroySession, parseUser, userContext };
