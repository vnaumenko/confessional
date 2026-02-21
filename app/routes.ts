import {
  index,
  layout,
  type RouteConfig,
  route,
} from '@react-router/dev/routes';

export const ROUTES = {
  INDEX: '/',
  CHAT: '/chat/:id?',
  PROFILE: '/profile',
  ENTRY: '/entry',
} as const;

export default [
  layout('routes/app.layout.tsx', { id: 'appLayout' }, [
    index('routes/index/index.tsx'),
    route(ROUTES.CHAT, 'routes/chat/index.tsx'),
    route(ROUTES.PROFILE, 'routes/profile/index.tsx'),
  ]),
  route(ROUTES.ENTRY, 'routes/entry/index.tsx'),
  // API
  route(
    '/.well-known/appspecific/com.chrome.devtools.json',
    'api/wellKnown.ts',
  ),
  route('/__api/delete-conversation/:id?', 'api/deleteConversation.ts'),
  route('/__api/delete-all-conversations', 'api/deleteAllConversations.ts'),
  route('/__api/locale/:lng/:ns', 'api/locale.ts'),
  route('/__api/create-invoice', 'api/createInvoice.ts'),
] satisfies RouteConfig;
