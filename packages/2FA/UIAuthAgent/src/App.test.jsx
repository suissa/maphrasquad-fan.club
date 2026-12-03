import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the header correctly', () => {
    render(<App />)
    const headerElement = screen.getByText(/Entrar sem senha/i)
    expect(headerElement).toBeInTheDocument()
  })
})
