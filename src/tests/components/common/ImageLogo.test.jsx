import React from 'react'
import { render, screen } from '@testing-library/react'
import ImageLogo from '../../../components/common/ImageLogo'

describe('ImageLogo Component', () => {
  describe('Basic Rendering', () => {
    test('renders image element', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toBeInTheDocument()
    })

    test('renders with correct alt text', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img', { name: 'Nav' })
      expect(image).toBeInTheDocument()
    })

    test('has correct src attribute', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('src', '/images/image.png')
    })

    test('renders without any props', () => {
      expect(() => render(<ImageLogo />)).not.toThrow()
    })
  })

  describe('Container Styling', () => {
    test('container has backdrop-blur-md class', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('backdrop-blur-md')
    })

    test('container has rounded-full class', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('rounded-full')
    })

    test('container has p-2 class', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('p-2')
    })

    test('container has shadow-lg class', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('shadow-lg')
    })

    test('container has gradient background classes', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('bg-gradient-to-br')
      expect(container).toHaveClass('from-blue-100')
      expect(container).toHaveClass('via-purple-100')
      expect(container).toHaveClass('to-pink-100')
    })

    test('container has border classes', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass('border')
      expect(container).toHaveClass('border-white/20')
    })

    test('container has all required classes', () => {
      render(<ImageLogo />)
      
      const container = screen.getByRole('img').parentElement
      expect(container).toHaveClass(
        'backdrop-blur-md',
        'rounded-full', 
        'p-2',
        'shadow-lg',
        'bg-gradient-to-br',
        'from-blue-100',
        'via-purple-100',
        'to-pink-100',
        'border',
        'border-white/20'
      )
    })
  })

  describe('Image Styling', () => {
    test('image has w-25 class', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveClass('w-25')
    })

    test('image has h-10 class', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveClass('h-10')
    })

    test('image has object-contain class', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveClass('object-contain')
    })

    test('image has rounded-full class', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveClass('rounded-full')
    })

    test('image has all required classes', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveClass(
        'w-25',
        'h-10',
        'object-contain',
        'rounded-full'
      )
    })
  })

  describe('Component Structure', () => {
    test('image is wrapped in a div container', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      const container = image.parentElement
      expect(container.tagName.toLowerCase()).toBe('div')
    })

    test('div contains only one image', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      const container = image.parentElement
      expect(container.children).toHaveLength(1)
      expect(container.firstChild).toBe(image)
    })

    test('component returns single div with image', () => {
      const { container } = render(<ImageLogo />)
      
      const outerDiv = container.firstChild
      expect(outerDiv.tagName.toLowerCase()).toBe('div')
      
      const image = outerDiv.firstChild
      expect(image.tagName.toLowerCase()).toBe('img')
    })
  })

  describe('Image Attributes', () => {
    test('image has correct src path', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image.src).toMatch(/\/images\/image\.png$/)
    })

    test('image has alt attribute for accessibility', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('alt', 'Nav')
    })

    test('alt text is not empty', () => {
      render(<ImageLogo />)
      
      const image = screen.getByRole('img')
      const altText = image.getAttribute('alt')
      expect(altText).toBeTruthy()
      expect(altText.length).toBeGreaterThan(0)
    })
  })

  describe('Component Consistency', () => {
    test('renders consistently multiple times', () => {
      const { unmount, container } = render(<ImageLogo />)
      const firstRender = container.innerHTML
      unmount()
      
      const { container: secondContainer } = render(<ImageLogo />)
      const secondRender = secondContainer.innerHTML
      
      expect(firstRender).toBe(secondRender)
    })

    test('component is stateless and pure', () => {
      const { container: container1 } = render(<ImageLogo />)
      const { container: container2 } = render(<ImageLogo />)
      
      expect(container1.innerHTML).toBe(container2.innerHTML)
    })
  })

  describe('Accessibility', () => {
    test('image has proper role', () => {
      render(<ImageLogo />)
      
      expect(screen.getByRole('img')).toBeInTheDocument()
    })

    test('image is accessible by alt text', () => {
      render(<ImageLogo />)
      
      expect(screen.getByAltText('Nav')).toBeInTheDocument()
    })
  })
})