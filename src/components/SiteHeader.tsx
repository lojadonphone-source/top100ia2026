import { Search, Sparkles, LogOut } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Category, FilterContextType } from '@/types'
import { useAuth } from '@/context/AuthContext'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const CATEGORIES: Category[] = [
  'Todas',
  'Assistentes, Produtividade e Organização',
  'Conteúdo, Redação e Texto',
  'Imagem, Vídeo e Multimídia',
  'Áudio / Voz / Música',
  'Desenvolvimento e Agentes',
  'Negócios, Automação e Inteligência Operacional',
  'Especialistas de nicho / Funções específicas',
  'Exploração, Pesquisa e Estudo',
  'Outras Ferramentas Notáveis em 2026',
]

export function SiteHeader({
  search,
  setSearch,
  category,
  setCategory,
}: FilterContextType) {
  const { logout } = useAuth()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header">
      <div className="container mx-auto max-w-[1440px] px-4 py-4 space-y-6">
        {/* Top Row: Logo & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 group cursor-default self-start md:self-center">
            <div className="p-2 rounded-lg bg-gradient-brand shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-shadow">
              <Sparkles className="w-5 h-5 text-white fill-white" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white uppercase font-display">
              AS MELHORES FERRAMENTAS DE{' '}
              <span className="text-gradient">IA 2026</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto md:flex-1 justify-end">
            <div className="relative w-full md:max-w-md">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="w-5 h-5" />
              </div>
              <Input
                type="text"
                placeholder="Buscar ferramenta..."
                className="w-full pl-10 h-11 bg-white/5 border-white/10 rounded-full focus-visible:ring-purple-500 focus-visible:border-purple-500 transition-all text-white placeholder:text-muted-foreground/60"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
                  className="shrink-0 text-muted-foreground hover:text-white hover:bg-white/10 rounded-full h-11 w-11"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Sair</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Bottom Row: Category Pills */}
        <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex items-center gap-2 min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border whitespace-nowrap',
                    isActive
                      ? 'bg-gradient-brand text-white border-transparent shadow-lg shadow-purple-500/25'
                      : 'bg-transparent text-muted-foreground border-white/10 hover:border-white/20 hover:text-white hover:bg-white/5',
                  )}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  )
}
