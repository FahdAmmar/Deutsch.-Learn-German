import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('shows its title as plain text by default, so it never adds a stray heading to a page', () => {
    render(<EmptyState title="لا شيء هنا" />)
    expect(screen.getByText('لا شيء هنا')).toBeInTheDocument()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })

  it('can be the page heading when the empty state is the whole page', () => {
    render(<EmptyState as="h1" title="لا شيء هنا" />)
    expect(screen.getByRole('heading', { level: 1, name: 'لا شيء هنا' })).toBeInTheDocument()
  })
})
