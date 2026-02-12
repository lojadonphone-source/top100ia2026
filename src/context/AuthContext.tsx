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

// Define the valid credentials as specified in the requirements
const VALID_CREDENTIALS = [
  { user: 'acesso2026_01', pass: 'T9x!L3p#Q7m' },
  { user: 'iaelite_02', pass: 'R4v@K8z$N2y' },
  { user: 'topia_user03', pass: 'M7q!W2s#X9a' },
  { user: 'acessoVip_04', pass: 'Z8n@P4t$L6r' },
  { user: 'iapremium05', pass: 'B3x!F9k#Q1v' },
  { user: 'arsenalIA_06', pass: 'C6m@T2y$H8p' },
  { user: 'hubia_07', pass: 'V1r!N7z#K4s' },
  { user: 'acessoTop_08', pass: 'L9p@X3q$M5t' },
  { user: 'superIA_09', pass: 'D2k!R8v#Z6n' },
  { user: 'ia2026_master10', pass: 'H7y@C1m$P4x' },
]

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
    // Find if the provided username and password match any valid credential
    const isValid = VALID_CREDENTIALS.some(
      (cred) => cred.user === username && cred.pass === pass,
    )

    if (isValid) {
      setIsAuthenticated(true)
      localStorage.setItem('isAuthenticated', 'true')
      return true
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
