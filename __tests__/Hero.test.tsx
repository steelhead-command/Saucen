import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '@/components/Hero'

describe('Hero Section', () => {
  it('renders the SAUS\'N wordmark', () => {
    render(<Hero />)
    expect(screen.getByText("SAUS'N")).toBeInTheDocument()
  })

  it('renders the tagline', () => {
    render(<Hero />)
    expect(screen.getByText('Sauce that hits your macros')).toBeInTheDocument()
  })

  it('renders the CTA button', () => {
    render(<Hero />)
    const cta = screen.getByRole('link', { name: /get the drip/i })
    expect(cta).toBeInTheDocument()
    expect(cta).toHaveAttribute('href', '#cta')
  })

  it('renders a scroll indicator', () => {
    render(<Hero />)
    expect(screen.getByLabelText(/scroll down/i)).toBeInTheDocument()
  })

  it('has proper section semantics', () => {
    render(<Hero />)
    const section = screen.getByRole('banner')
    expect(section).toBeInTheDocument()
  })
})
