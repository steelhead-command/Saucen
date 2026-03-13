import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Problem from '@/components/Problem'

describe('Problem Section', () => {
  it('renders the headline', () => {
    render(<Problem />)
    expect(screen.getByText('Your sauce is lying to you')).toBeInTheDocument()
  })

  it('renders BBQ sauce sugar stat', () => {
    render(<Problem />)
    expect(screen.getByText(/16g sugar per serving/i)).toBeInTheDocument()
  })

  it('renders ranch calories stat', () => {
    render(<Problem />)
    expect(screen.getByText(/140 calories, 0g protein/i)).toBeInTheDocument()
  })

  it('renders hot sauce stat', () => {
    render(<Problem />)
    expect(screen.getByText(/flavor but zero nutrition/i)).toBeInTheDocument()
  })

  it('has proper section semantics', () => {
    render(<Problem />)
    expect(screen.getByTestId('problem-section')).toBeInTheDocument()
  })
})
