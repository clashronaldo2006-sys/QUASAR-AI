import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'quasar_jwt'

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY))

  const login = (jwt) => {
    setToken(jwt)
    localStorage.setItem(STORAGE_KEY, jwt)
  }

  const logout = () => {
    setToken(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = useMemo(() => ({ token, login, logout }), [token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
