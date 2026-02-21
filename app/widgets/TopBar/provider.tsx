import { type FC, type PropsWithChildren, useState } from 'react'
import { TopBarContext } from './context'

export const TopBarProvider: FC<PropsWithChildren> = ({ children }) => {
  const [title, setTitle] = useState<string>('')
  const [backTo, setBackTo] = useState<string | undefined>(undefined)

  return (
    <TopBarContext.Provider
      value={{
        title,
        setTitle,
        setBackTo,
        backTo,
      }}
    >
      {children}
    </TopBarContext.Provider>
  )
}
