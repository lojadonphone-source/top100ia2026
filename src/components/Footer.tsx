import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="w-full py-8 px-4 border-t border-white/10 bg-black/40 mt-auto">
      <div className="container mx-auto max-w-[1440px] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground">
          <p>© 2026 Melhores Ferramentas IA. Todos os direitos reservados.</p>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="rounded-full gap-2 border-white/10 hover:bg-white/5 hover:text-white transition-colors"
          onClick={scrollToTop}
        >
          Voltar ao topo
          <ArrowUp className="h-4 w-4" />
        </Button>
      </div>
    </footer>
  )
}
