import { useRouteLoaderData } from 'react-router'
import type { loader } from '~/routes/app.layout'

export const useAppLoaderData = () => {
  const loaderData = useRouteLoaderData<typeof loader>('appLayour')

  if (!loaderData) {
    throw new Error('App layout loader data not found')
  }

  return loaderData
}
