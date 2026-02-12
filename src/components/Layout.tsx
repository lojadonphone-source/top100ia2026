import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'
import { Category, FilterContextType } from '@/types'

export default function Layout() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category>('Todas')

  const contextValue: FilterContextType = {
    search,
    setSearch,
    category,
    setCategory,
  }

  return (
    <main className="flex flex-col min-h-screen bg-background">
      <SiteHeader {...contextValue} />

      {/* Spacer for fixed header */}
      <div className="h-[148px] md:h-[148px]" />

      <div className="flex-1 w-full">
        <Outlet context={contextValue} />
      </div>

      <Footer />
    </main>
  )
}
