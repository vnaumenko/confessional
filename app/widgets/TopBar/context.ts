import { createContext, type ReactNode } from 'react'

interface TopBarContextType {
  title: string
  setTitle: (title: string) => void
  backTo?: string
  setBackTo: (to?: string) => void
}

interface TopBarProviderProps {
  children: ReactNode
}

const TopBarContext = createContext<TopBarContextType | undefined>(undefined)

export { TopBarContext, type TopBarContextType, type TopBarProviderProps }
