import { useRouteLoaderData } from 'react-router'
import type { loader } from '~/root'

export const useRootLoaderData = () => {
  const routeLoaderData = useRouteLoaderData<typeof loader>('root')

  if (!routeLoaderData) {
    throw new Error('Root loader data not found')
  }

  return routeLoaderData
}
