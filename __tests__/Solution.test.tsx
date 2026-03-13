import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Solution from '@/components/Solution'

describe('Solution Section', () => {
  it('renders the headline', () => {
    render(<Solution />)
    expect(screen.getByText('Sauce, upgraded')).toBeInTheDocument()
  })

  it('renders high protein badge', () => {
    render(<Solution />)
    expect(screen.getByText(/high protein/i)).toBeInTheDocument()
  })

  it('renders low sugar badge', () => {
    render(<Solution />)
    expect(screen.getByText(/low sugar/i)).toBeInTheDocument()
  })

  it('renders clean ingredients badge', () => {
    render(<Solution />)
    expect(screen.getByText(/clean ingredients/i)).toBeInTheDocument()
  })

  it('renders flavor cards', () => {
    render(<Solution />)
    const flavors = screen.getAllByTestId('flavor-card')
    expect(flavors.length).toBeGreaterThanOrEqual(3)
  })

  it('has proper section semantics', () => {
    render(<Solution />)
    expect(screen.getByTestId('solution-section')).toBeInTheDocument()
  })
})
