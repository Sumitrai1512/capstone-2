import React from 'react'
import { render, screen } from '@testing-library/react'
import HomePage from '../../pages/HomePage'

// Mock NavBar component
jest.mock('../../components/layout/NavBar', () => {
  return function MockNavBar() {
    return <nav data-testid="navbar">Navigation Bar</nav>
  }
})

describe('HomePage Component', () => {
  describe('Basic Rendering', () => {
    test('renders without crashing', () => {
      expect(() => render(<HomePage />)).not.toThrow()
    })

    test('renders navbar', () => {
      render(<HomePage />)
      
      expect(screen.getByTestId('navbar')).toBeInTheDocument()
    })
  })

  describe('Main Container Styling', () => {
    test('main container has correct styling classes', () => {
      const { container } = render(<HomePage />)
      
      const mainContainer = container.firstChild
      expect(mainContainer).toHaveClass(
        'min-h-screen',
        'bg-gradient-to-br',
        'from-blue-100',
        'via-purple-100',
        'to-pink-100'
      )
    })

    test('content container has correct styling classes', () => {
      render(<HomePage />)
      
      const contentDiv = screen.getByText(/Welcome to/i).closest('div').parentElement
      expect(contentDiv).toHaveClass('pt-24', 'px-6')
    })
  })

  describe('Welcome Section', () => {
    test('renders welcome message', () => {
      render(<HomePage />)
      
      expect(screen.getByText(/Welcome to/i)).toBeInTheDocument()
      expect(screen.getByText('CORE')).toBeInTheDocument()
      expect(screen.getByText(/team's capstone!/i)).toBeInTheDocument()
    })

    test('welcome section has correct styling', () => {
      render(<HomePage />)
      
      const welcomeSection = screen.getByText(/Welcome to/i).closest('div')
      expect(welcomeSection).toHaveClass('text-center', 'mb-16')
    })

    test('welcome heading has correct styling', () => {
      render(<HomePage />)
      
      const heading = screen.getByText(/Welcome to/i).closest('h2')
      expect(heading).toHaveClass(
        'text-4xl',
        'md:text-5xl',
        'font-bold',
        'text-gray-800',
        'mb-4'
      )
    })

    test('CORE span has gradient styling', () => {
      render(<HomePage />)
      
      const coreSpan = screen.getByText('CORE')
      expect(coreSpan).toHaveClass(
        'inline',
        'text-6xl',
        'md:text-7xl',
        'font-extrabold',
        'text-transparent',
        'bg-clip-text',
        'bg-gradient-to-r',
        'from-blue-500',
        'via-purple-500',
        'to-pink-500'
      )
    })
  })

  describe('Team Members Section', () => {
    test('renders team members title', () => {
      render(<HomePage />)
      
      expect(screen.getByText('Team Members')).toBeInTheDocument()
    })

    test('team members title has correct styling', () => {
      render(<HomePage />)
      
      const title = screen.getByText('Team Members')
      expect(title).toHaveClass(
        'text-3xl',
        'font-bold',
        'text-center',
        'text-gray-800',
        'mb-12'
      )
    })

    test('team section container has correct styling', () => {
      render(<HomePage />)
      
      const teamSection = screen.getByText('Team Members').closest('div')
      expect(teamSection).toHaveClass('max-w-6xl', 'mx-auto')
    })

    test('team cards grid has correct styling', () => {
      render(<HomePage />)
      
      const grid = screen.getByText('Team Members').nextElementSibling
      expect(grid).toHaveClass(
        'grid',
        'grid-cols-1',
        'md:grid-cols-2',
        'lg:grid-cols-3',
        'xl:grid-cols-5',
        'gap-6',
        'mb-16'
      )
    })
  })

  describe('Team Member Cards', () => {
    test('renders all team members', () => {
      render(<HomePage />)
      
      expect(screen.getByText('Sidhharth Choudary')).toBeInTheDocument()
      expect(screen.getByText('Shriraj Patil')).toBeInTheDocument()
      expect(screen.getByText('Soham Khochare')).toBeInTheDocument()
      expect(screen.getByText('Vikram Kumar')).toBeInTheDocument()
      expect(screen.getByText('Sumit Rai')).toBeInTheDocument()
    })

    test('renders all team member roles', () => {
      render(<HomePage />)
      
      const backendDevelopers = screen.getAllByText('Backend Developer')
      expect(backendDevelopers).toHaveLength(3)
      
      const fullStackDevelopers = screen.getAllByText('Full Stack Developer')
      expect(fullStackDevelopers).toHaveLength(2)
    })

    test('team member cards have correct styling', () => {
      render(<HomePage />)
      
      const firstMemberCard = screen.getByText('Sidhharth Choudary').closest('div').parentElement
      expect(firstMemberCard).toHaveClass(
        'bg-white/80',
        'backdrop-blur-md',
        'p-6',
        'rounded-2xl',
        'shadow-lg',
        'hover:shadow-xl',
        'transition-all',
        'duration-300',
        'hover:scale-105',
        'border',
        'border-white/20'
      )
    })

    test('team member card content has correct styling', () => {
      render(<HomePage />)
      
      const cardContent = screen.getByText('Sidhharth Choudary').closest('div')
      expect(cardContent).toHaveClass('text-center')
    })

    test('team member names have correct styling', () => {
      render(<HomePage />)
      
      const memberName = screen.getByText('Sidhharth Choudary')
      expect(memberName).toHaveClass(
        'text-xl',
        'font-bold',
        'text-gray-800',
        'mb-2'
      )
    })

    test('team member roles have correct styling', () => {
      render(<HomePage />)
      
      const memberRole = screen.getAllByText('Backend Developer')[0]
      expect(memberRole).toHaveClass(
        'text-gray-600',
        'font-medium'
      )
    })

    test('renders exactly 5 team member cards', () => {
      render(<HomePage />)
      
      const memberCards = screen.getAllByText(/Developer$/)
      expect(memberCards).toHaveLength(5)
    })
  })

  describe('Developer Quote Section', () => {
    test('renders developer quote', () => {
      render(<HomePage />)
      
      expect(screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."')).toBeInTheDocument()
    })

    test('renders quote attribution', () => {
      render(<HomePage />)
      
      expect(screen.getByText('— Cory House')).toBeInTheDocument()
    })

    test('quote container has correct styling', () => {
      render(<HomePage />)
      
      const quoteContainer = screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."').closest('div').parentElement
      expect(quoteContainer).toHaveClass('text-center', 'max-w-4xl', 'mx-auto')
    })

    test('quote card has correct styling', () => {
      render(<HomePage />)
      
      const quoteCard = screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."').closest('div')
      expect(quoteCard).toHaveClass(
        'bg-white/80',
        'backdrop-blur-md',
        'p-8',
        'rounded-2xl',
        'shadow-lg',
        'border',
        'border-white/20'
      )
    })

    test('blockquote has correct styling', () => {
      render(<HomePage />)
      
      const blockquote = screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."')
      expect(blockquote).toHaveClass(
        'text-2xl',
        'md:text-3xl',
        'font-semibold',
        'text-gray-700',
        'italic',
        'mb-4'
      )
    })

    test('cite has correct styling', () => {
      render(<HomePage />)
      
      const cite = screen.getByText('— Cory House')
      expect(cite).toHaveClass(
        'text-lg',
        'text-gray-500',
        'font-medium'
      )
    })
  })

  describe('Component Structure', () => {
    test('content div contains welcome section and team section', () => {
      render(<HomePage />)
      
      const contentDiv = screen.getByText(/Welcome to/i).closest('div').parentElement
      expect(contentDiv.children).toHaveLength(2) // Welcome section and team section
    })

    test('team section contains title, grid, and quote', () => {
      render(<HomePage />)
      
      const teamSection = screen.getByText('Team Members').closest('div')
      expect(teamSection.children).toHaveLength(3) // Title, grid, and quote
    })
  })

  describe('Responsive Design', () => {
    test('welcome heading has responsive text sizes', () => {
      render(<HomePage />)
      
      const heading = screen.getByText(/Welcome to/i).closest('h2')
      expect(heading).toHaveClass('text-4xl', 'md:text-5xl')
    })

    test('team grid has responsive columns', () => {
      render(<HomePage />)
      
      const grid = screen.getByText('Team Members').nextElementSibling
      expect(grid).toHaveClass(
        'grid-cols-1',
        'md:grid-cols-2',
        'lg:grid-cols-3',
        'xl:grid-cols-5'
      )
    })

    test('quote has responsive text sizes', () => {
      render(<HomePage />)
      
      const quote = screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."')
      expect(quote).toHaveClass('text-2xl', 'md:text-3xl')
    })
  })

  describe('Static Content', () => {
    test('displays consistent static content', () => {
      const { unmount } = render(<HomePage />)
      expect(screen.getByText(/Welcome to/i)).toBeInTheDocument()
      expect(screen.getByText('CORE')).toBeInTheDocument()
      unmount()
      
      render(<HomePage />)
      expect(screen.getByText(/Welcome to/i)).toBeInTheDocument()
      expect(screen.getByText('CORE')).toBeInTheDocument()
      expect(screen.getByText('Team Members')).toBeInTheDocument()
    })

    test('quote content is static and consistent', () => {
      render(<HomePage />)
      
      expect(screen.getByText('"Code is like humor. When you have to explain it, it\'s bad."')).toBeInTheDocument()
      expect(screen.getByText('— Cory House')).toBeInTheDocument()
    })
  })
})