import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import { Input } from '../Input'

describe('Input', () => {
  it('renders input with label', () => {
    render(<Input label="Email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('displays error message', () => {
    render(<Input label="Email" error="Invalid email" />)
    expect(screen.getByText('Invalid email')).toBeInTheDocument()
  })

  it('displays helper text', () => {
    render(<Input label="Email" helperText="Enter your email address" />)
    expect(screen.getByText('Enter your email address')).toBeInTheDocument()
  })

  it('handles input changes', async () => {
    const handleChange = jest.fn()
    render(<Input label="Email" onChange={handleChange} />)
    
    const input = screen.getByLabelText('Email')
    await userEvent.type(input, 'test@example.com')
    
    expect(handleChange).toHaveBeenCalled()
  })

  it('applies error styles when error is present', () => {
    render(<Input label="Email" error="Invalid" />)
    const input = screen.getByLabelText('Email')
    expect(input).toHaveClass('border-red-500')
  })
})
