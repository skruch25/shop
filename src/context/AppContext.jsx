import { createContext } from 'react'

const AppContext = createContext({ currency: 'USD', locale: 'en-US' })

export function AppContextProvider({ children }) {
  return <AppContext.Provider value={{ currency: 'USD', locale: 'en-US' }}>{children}</AppContext.Provider>
}
