import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Brand from '@/components/Brand'

describe('Brand Section', () => {
  it('renders the headline', () => {
    render(<Brand />)
    expect(screen.getByText('Who we are')).toBeInTheDocument()
  })

  it('renders founder story', () => {
    render(<Brand />)
    expect(screen.getByTestId('founder-story')).toBeInTheDocument()
  })

  it('renders customer persona', () => {
    render(<Brand />)
    expect(screen.getByText(/Meet the Saus'n customer/i)).toBeInTheDocument()
  })

  it('has proper section semantics', () => {
    render(<Brand />)
    expect(screen.getByTestId('brand-section')).toBeInTheDocument()
  })
})
