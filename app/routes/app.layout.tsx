import { Outlet } from 'react-router';
import { authMiddleware } from '~/middlewares';
import { userContext } from '~/session';
import { TopBar, TopBarProvider } from '~/widgets/TopBar';
import type { Route } from './+types/app.layout';

export const middleware: Array<Route.MiddlewareFunction> = [authMiddleware];

export const loader = async ({ context }: Route.LoaderArgs) => {
  const user = context.get(userContext);

  return {
    user,
  };
};

export default function AppLayout() {
  return (
    <TopBarProvider>
      <div className="h-screen grid grid-rows-[auto_1fr]">
        <TopBar />
        <main>
          <Outlet />
        </main>
      </div>
    </TopBarProvider>
  );
}
