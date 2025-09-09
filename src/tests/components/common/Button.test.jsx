import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../../../components/common/Button'

describe('Button Component', () => {
  describe('Basic Rendering', () => {
    test('renders button element', () => {
      render(<Button title="Test Button" />)
      
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    test('renders button with title text', () => {
      render(<Button title="Click Me" />)
      
      expect(screen.getByText('Click Me')).toBeInTheDocument()
    })

    test('renders button with different title', () => {
      render(<Button title="Submit" />)
      
      expect(screen.getByText('Submit')).toBeInTheDocument()
    })

    test('renders without title prop', () => {
      render(<Button />)
      
      expect(screen.getByRole('button')).toBeInTheDocument()
    })
  })

  describe('Styling Classes', () => {
    test('button has correct CSS classes', () => {
      render(<Button title="Styled Button" />)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('px-4')
      expect(button).toHaveClass('py-2')
      expect(button).toHaveClass('text-blue-500')
      expect(button).toHaveClass('rounded')
      expect(button).toHaveClass('hover:bg-blue-100')
      expect(button).toHaveClass('bg-gradient-to-br')
      expect(button).toHaveClass('from-blue-100')
      expect(button).toHaveClass('via-purple-100')
      expect(button).toHaveClass('to-pink-100')
    })

    test('button is wrapped in a div', () => {
      render(<Button title="Wrapped Button" />)
      
      const button = screen.getByRole('button')
      expect(button.parentElement.tagName.toLowerCase()).toBe('div')
    })
  })

  describe('Click Handling', () => {
    test('calls onClick prop when clicked', () => {
      const mockOnClick = jest.fn()
      render(<Button title="Click Me" onClick={mockOnClick} />)
      
      fireEvent.click(screen.getByRole('button'))
      expect(mockOnClick).toHaveBeenCalledTimes(1)
    })

    test('calls onClick multiple times when clicked multiple times', () => {
      const mockOnClick = jest.fn()
      render(<Button title="Multi Click" onClick={mockOnClick} />)
      
      const button = screen.getByRole('button')
      fireEvent.click(button)
      fireEvent.click(button)
      fireEvent.click(button)
      
      expect(mockOnClick).toHaveBeenCalledTimes(3)
    })

    test('does not crash when onClick is not provided', () => {
      render(<Button title="No Click Handler" />)
      
      const button = screen.getByRole('button')
      expect(() => fireEvent.click(button)).not.toThrow()
    })

    test('does not crash when onClick is undefined', () => {
      render(<Button title="Undefined Click" onClick={undefined} />)
      
      const button = screen.getByRole('button')
      expect(() => fireEvent.click(button)).not.toThrow()
    })
  })

  describe('Props Handling', () => {
    test('renders with empty string title', () => {
      render(<Button title="" />)
      
      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
      expect(button.textContent).toBe('')
    })

    test('renders with numeric title', () => {
      render(<Button title={123} />)
      
      expect(screen.getByText('123')).toBeInTheDocument()
    })

    test('renders with boolean title', () => {
      render(<Button title={true} />)
      
      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
    })

    test('renders with null title', () => {
      render(<Button title={null} />)
      
      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
    })
  })

  describe('Structure', () => {
    test('component returns a div containing a button', () => {
      const { container } = render(<Button title="Structure Test" />)
      
      const outerDiv = container.firstChild
      expect(outerDiv.tagName.toLowerCase()).toBe('div')
      
      const button = outerDiv.firstChild
      expect(button.tagName.toLowerCase()).toBe('button')
    })

    test('div wrapper contains only one button', () => {
      render(<Button title="Single Button" />)
      
      const button = screen.getByRole('button')
      const wrapper = button.parentElement
      expect(wrapper.children).toHaveLength(1)
    })
  })

  describe('Accessibility', () => {
    test('button is focusable', () => {
      render(<Button title="Focusable" />)
      
      const button = screen.getByRole('button')
      button.focus()
      expect(button).toHaveFocus()
    })

    test('button has proper role', () => {
      render(<Button title="Role Test" />)
      
      expect(screen.getByRole('button')).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    test('renders without any props', () => {
      expect(() => render(<Button />)).not.toThrow()
    })

    test('handles complex title strings', () => {
      const complexTitle = "Button with special chars !@#$%^&*()"
      render(<Button title={complexTitle} />)
      
      expect(screen.getByText(complexTitle)).toBeInTheDocument()
    })

    test('handles very long title', () => {
      const longTitle = "This is a very long button title that could potentially cause layout issues"
      render(<Button title={longTitle} />)
      
      expect(screen.getByText(longTitle)).toBeInTheDocument()
    })
  })
})