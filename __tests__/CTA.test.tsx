import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CTA from '@/components/CTA'

describe('CTA Section', () => {
  it('renders the headline', () => {
    render(<CTA />)
    expect(screen.getByText("Let's talk")).toBeInTheDocument()
  })

  it('renders email input', () => {
    render(<CTA />)
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<CTA />)
    expect(screen.getByRole('button', { name: /request.*pitch deck/i })).toBeInTheDocument()
  })

  it('validates email is required', async () => {
    const user = userEvent.setup()
    render(<CTA />)
    const button = screen.getByRole('button', { name: /request.*pitch deck/i })
    const input = screen.getByPlaceholderText(/email/i) as HTMLInputElement
    expect(input).toBeRequired()
  })

  it('shows success state after submission', async () => {
    const user = userEvent.setup()
    render(<CTA />)
    const input = screen.getByPlaceholderText(/email/i)
    const button = screen.getByRole('button', { name: /request.*pitch deck/i })

    await user.type(input, 'investor@example.com')
    await user.click(button)

    expect(screen.getByText(/thank you/i)).toBeInTheDocument()
  })

  it('has proper section id for scroll targeting', () => {
    render(<CTA />)
    expect(screen.getByTestId('cta-section')).toHaveAttribute('id', 'cta')
  })
})
