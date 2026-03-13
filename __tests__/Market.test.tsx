import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Market from '@/components/Market'

describe('Market Section', () => {
  it('renders the headline', () => {
    render(<Market />)
    expect(screen.getByText('The numbers')).toBeInTheDocument()
  })

  it('renders condiment market size', () => {
    render(<Market />)
    expect(screen.getByText(/\$25B\+/)).toBeInTheDocument()
  })

  it('renders protein market growth', () => {
    render(<Market />)
    expect(screen.getByText('Protein Product Growth')).toBeInTheDocument()
  })

  it('renders the insight callout', () => {
    render(<Market />)
    expect(screen.getByTestId('market-insight')).toBeInTheDocument()
  })

  it('has proper section semantics', () => {
    render(<Market />)
    expect(screen.getByTestId('market-section')).toBeInTheDocument()
  })
})
