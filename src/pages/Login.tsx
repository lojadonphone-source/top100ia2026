import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import {
  Sparkles,
  Lock,
  MessageCircle,
  Check,
  ArrowRight,
  Zap,
} from 'lucide-react'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(username, password)) {
      toast({
        title: 'Login realizado com sucesso',
        description: 'Bem-vindo à plataforma de ferramentas de IA.',
      })
      navigate('/')
    } else {
      toast({
        variant: 'destructive',
        title: 'Credenciais inválidas',
        description: 'Verifique seu nome de usuário e senha.',
      })
    }
  }

  const benefits = [
    'Conteúdos para redes sociais',
    'Projetos estratégicos',
    'Planejamentos',
    'Imagens',
    'Vídeos',
    'Textos',
    'Prompts',
    'Sites',
    'Aplicativos',
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 md:p-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40vw] h-[40vw] min-w-[300px] min-h-[300px] bg-purple-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[35vw] h-[35vw] min-w-[300px] min-h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] left-[40%] w-[20vw] h-[20vw] min-w-[200px] min-h-[200px] bg-indigo-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10 my-8">
        {/* Sales Copy Section - Appears first on mobile */}
        <div className="space-y-8 animate-fade-in-up">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm w-fit">
              <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-medium text-white/90 uppercase tracking-wider">
                Acesso Imediato
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Entre no{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                Futuro da IA
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Uma seleção definitiva de ferramentas de IA, cuidadosamente
              selecionadas por profissionais especialistas para revolucionar a
              forma como você trabalha e cria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <div className="flex-shrink-0 p-1 rounded-full bg-green-500/10 group-hover:bg-green-500/20 transition-colors">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                </div>
                <span className="text-white/80 group-hover:text-white transition-colors text-sm">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground line-through">
                  De R$ 97,00
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">R$ 9,90</span>
                  <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full uppercase tracking-wide">
                    Oferta Única
                  </span>
                </div>
              </div>

              <Button
                className="w-full sm:w-auto flex-1 h-14 text-base font-bold bg-gradient-brand hover:opacity-90 shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02] text-white"
                asChild
              >
                <a
                  href="https://pay.hotmart.com/H104411666Q?bid=1770907824859"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GARANTIR MEU ACESSO AGORA
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground flex items-center gap-2">
              <Lock className="w-3 h-3" />
              Acesso liberado imediatamente após o pagamento via Hotmart
            </p>
          </div>
        </div>

        {/* Login Form Section */}
        <div className="w-full max-w-md mx-auto lg:ml-auto">
          <Card className="border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl relative z-10 animate-fade-in-up delay-100 overflow-hidden">
            {/* Decorative top gradient */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-brand" />

            <CardHeader className="space-y-2 text-center pt-8">
              <div className="flex justify-center mb-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shadow-lg">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-white">
                Área de Membros
              </CardTitle>
              <CardDescription>
                Digite suas credenciais para acessar a plataforma.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Usuário</Label>
                  <div className="relative">
                    <Input
                      id="username"
                      type="text"
                      placeholder="Seu usuário de acesso"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus:bg-white/10 transition-colors h-11"
                      required
                    />
                    <div className="absolute left-3 top-3 text-muted-foreground/50">
                      <Sparkles className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Senha</Label>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type="password"
                      placeholder="Sua senha secreta"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus:bg-white/10 transition-colors h-11"
                      required
                    />
                    <div className="absolute left-3 top-3 text-muted-foreground/50">
                      <Lock className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4 bg-white/5 p-6 border-t border-white/5">
                <Button
                  type="submit"
                  className="w-full bg-white text-black hover:bg-gray-200 font-bold h-11 transition-colors"
                >
                  Entrar na Plataforma
                </Button>

                <div className="relative flex items-center w-full py-1">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink-0 mx-4 text-xs uppercase text-muted-foreground">
                    Ou
                  </span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <div className="grid grid-cols-1 gap-3 w-full">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-white/10 hover:bg-white/5 hover:text-white h-10 text-xs sm:text-sm"
                    asChild
                  >
                    <a
                      href="https://wa.me/5549991287685?text=quero%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20acesso%20as%20melhores%20ferramentas%20de%20ia%202026"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4 mr-2 text-green-500" />
                      Problemas com acesso? Fale no WhatsApp
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full text-muted-foreground hover:text-white h-auto py-2 text-xs"
                    asChild
                  >
                    <a
                      href="https://pay.hotmart.com/H104411666Q?bid=1770907824859"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ainda não tem conta?{' '}
                      <span className="text-yellow-400 ml-1 hover:underline font-medium">
                        Comprar acesso
                      </span>
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </form>
          </Card>

          {/* Mobile only trust badge spacing */}
          <div className="mt-8 text-center lg:hidden opacity-60">
            <p className="text-xs text-muted-foreground">
              Plataforma segura e verificada
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
