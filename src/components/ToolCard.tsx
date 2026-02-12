import { useState } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import { Tool } from '@/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

interface ToolCardProps {
  tool: Tool
  index: number
}

export function ToolCard({ tool, index }: ToolCardProps) {
  const [imgError, setImgError] = useState(false)
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${new URL(tool.url).hostname}&sz=128`

  // Stagger animation based on index
  const animationDelay = `${(index % 10) * 0.05}s`

  return (
    <Card
      className="group relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm card-hover-glow animate-fade-in-up flex flex-col h-full"
      style={{ animationDelay, animationFillMode: 'both' }}
    >
      <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0 gap-3">
        <div className="relative rounded-xl overflow-hidden bg-black/40 p-3 border border-white/5 transition-transform duration-300 group-hover:scale-105 shrink-0">
          {!imgError ? (
            <img
              src={faviconUrl}
              alt={`${tool.name} icon`}
              className="w-10 h-10 object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <Sparkles className="w-10 h-10 text-primary/60" />
          )}
        </div>
        <Badge
          variant="secondary"
          className="bg-white/5 hover:bg-white/10 text-[10px] font-normal border-white/10 text-muted-foreground whitespace-normal text-right h-auto py-1 leading-tight max-w-[65%]"
        >
          {tool.category}
        </Badge>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <h3 className="text-lg font-bold mb-2 text-white group-hover:text-gradient transition-all">
          {tool.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {tool.description}
        </p>
      </CardContent>

      <CardFooter className="pt-0">
        <Button
          className="w-full rounded-full bg-gradient-brand hover:opacity-90 transition-opacity border-0 shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40"
          asChild
        >
          <a href={tool.url} target="_blank" rel="noopener noreferrer">
            Acessar Ferramenta
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
