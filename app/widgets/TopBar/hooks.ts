import { useContext } from 'react'
import { TopBarContext } from './context'

export const useTopBar = () => {
  const context = useContext(TopBarContext)

  if (!context) {
    throw new Error('useTopBar must be used within a TopBarProvider')
  }

  return context
}
