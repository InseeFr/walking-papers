import type { ReactNode } from 'react'

import { screen, within } from '@testing-library/react'

import { renderWithI18n } from '@/testing/render.tsx'

import Footer from './Footer.tsx'

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-router')>(
    '@tanstack/react-router',
  )

  return {
    ...actual,
    Link: function LinkMock({
      children,
      className,
      to,
    }: {
      children: ReactNode
      className?: string
      to: string
    }) {
      return (
        <a className={className} href={to}>
          {children}
        </a>
      )
    },
  }
})

describe('Footer', () => {
  beforeEach(() => {
    vi.stubEnv('APP_VERSION', '1.2.3')
    vi.stubEnv('LUNATIC_VERSION', '^4.5.6')
  })

  it('renders the footer landmark and copyright year', () => {
    renderWithI18n(<Footer />)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getByText(`© ${new Date().getFullYear()} Insee`),
    ).toBeInTheDocument()
  })

  it('renders the navigation links with their destinations', () => {
    renderWithI18n(<Footer />)

    const navigation = screen.getByRole('navigation', { name: 'Navigate' })

    expect(
      within(navigation).getByRole('link', { name: 'Home' }),
    ).toHaveAttribute('href', '/visualize')
    expect(
      screen.getByRole('link', { name: 'Accessibility: not compliant' }),
    ).toHaveAttribute('href', '/accessibility')
  })

  it('renders application and Lunatic versions without the range prefix', () => {
    renderWithI18n(<Footer />)

    expect(
      screen.getByText('Version 1.2.3 | Lunatic 4.5.6'),
    ).toBeInTheDocument()
  })
})
