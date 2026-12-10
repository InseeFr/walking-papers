import type { ReactNode } from 'react'

import Footer from '@/components/Footer.tsx'
import Header from '@/components/Header.tsx'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: Readonly<LayoutProps>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
