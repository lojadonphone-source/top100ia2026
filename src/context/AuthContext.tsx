import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'

interface AuthContextType {
  isAuthenticated: boolean
  login: (username: string, pass: string) => boolean
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check local storage for existing session
    const storedAuth = localStorage.getItem('isAuthenticated')
    if (storedAuth === 'true') {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const login = (username: string, pass: string) => {
    // Hardcoded credentials logic: user1/pass1 through user10/pass10
    // Check if username matches pattern user1...user10
    const match = username.match(/^user(\d+)$/)

    if (match) {
      const num = parseInt(match[1], 10)
      // Check if user number is between 1 and 10
      if (num >= 1 && num <= 10) {
        // Check if password matches pass{num}
        if (pass === `pass${num}`) {
          setIsAuthenticated(true)
          localStorage.setItem('isAuthenticated', 'true')
          return true
        }
      }
    }

    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('isAuthenticated')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, isLoading }}>
      {!isLoading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
