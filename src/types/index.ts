export type Category =
  | 'Todas'
  | 'Assistentes, Produtividade e Organização'
  | 'Conteúdo, Redação e Texto'
  | 'Imagem, Vídeo e Multimídia'
  | 'Áudio / Voz / Música'
  | 'Desenvolvimento e Agentes'
  | 'Negócios, Automação e Inteligência Operacional'
  | 'Especialistas de nicho / Funções específicas'
  | 'Exploração, Pesquisa e Estudo'
  | 'Outras Ferramentas Notáveis em 2026'

export interface Tool {
  id: string
  name: string
  description: string
  url: string
  category: Category
  featured?: boolean
}

export interface FilterContextType {
  search: string
  setSearch: (value: string) => void
  category: Category
  setCategory: (category: Category) => void
}
