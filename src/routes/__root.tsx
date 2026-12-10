import { memo } from 'react'

import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { Layout } from '@/components/Layout.tsx'
import ErrorPage from '@/features/errorPage/ErrorPage'

const RootComponent = memo(() => {
  return (
    <Layout>
      <Outlet />
      <TanStackRouterDevtools />
    </Layout>
  )
})

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootComponent,
  errorComponent: ErrorPage,
})
