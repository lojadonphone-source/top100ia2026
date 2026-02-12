import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { FilterContextType } from '@/types'
import { tools } from '@/data/tools'
import { ToolCard } from '@/components/ToolCard'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Index = () => {
  const { search, category, setSearch, setCategory } =
    useOutletContext<FilterContextType>()

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase())

      const matchesCategory = category === 'Todas' || tool.category === category

      return matchesSearch && matchesCategory
    })
  }, [search, category])

  const handleReset = () => {
    setSearch('')
    setCategory('Todas')
  }

  return (
    <div className="container mx-auto max-w-[1440px] py-8 px-4 min-h-[60vh]">
      {/* Tools Count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          Exibindo{' '}
          <span className="text-white font-medium">{filteredTools.length}</span>{' '}
          ferramentas
          {category !== 'Todas' && (
            <span>
              {' '}
              em <span className="text-primary">{category}</span>
            </span>
          )}
        </p>
      </div>

      {/* Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool, index) => (
            <ToolCard key={tool.id} tool={tool} index={index} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
          <div className="bg-white/5 p-6 rounded-full mb-6">
            <SearchX className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-white">
            Nenhuma ferramenta encontrada
          </h2>
          <p className="text-muted-foreground max-w-md mb-8">
            Não encontramos resultados para sua busca. Tente outros termos ou
            limpe os filtros.
          </p>
          <Button
            onClick={handleReset}
            className="bg-white text-black hover:bg-gray-200 rounded-full px-8"
          >
            Limpar Filtros
          </Button>
        </div>
      )}
    </div>
  )
}

export default Index
