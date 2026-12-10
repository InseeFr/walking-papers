import { createFileRoute } from '@tanstack/react-router'

import AccessibilityPage from '@/features/accessibility/AccessibilityPage'
import ErrorPage from '@/features/errorPage/ErrorPage'

export const Route = createFileRoute('/accessibility')({
  errorComponent: ({ error }) => {
    return (
      <ErrorPage
        error={error}
        reset={function (): void {
          throw new Error('Function not implemented.')
        }}
      />
    )
  },
  component: () => <AccessibilityPage />,
})
