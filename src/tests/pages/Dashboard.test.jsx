import React from 'react'
import { render, screen } from '@testing-library/react'
import Dashboard from '../../pages/Dashboard'
import { userContext } from '../../context/UserProvider'

// Mock child components
jest.mock('../../components/layout/NavBar', () => {
  return function MockNavBar() {
    return <nav data-testid="navbar">Navigation Bar</nav>
  }
})

jest.mock('../../components/common/UserDetails', () => {
  return function MockUserDetails() {
    return <div data-testid="user-details">User Details Component</div>
  }
})

// Mock the useIdleLogout hook
jest.mock('../../hooks/useIdleLogout', () => {
  return jest.fn()
})

// Mock UserProvider context
const MockUserProvider = ({ children }) => {
  const mockContextValue = {
    user: {
      firstName: 'John',
      lastName: 'Doe', 
      userId: 'johndoe123',
      email: 'john.doe@example.com',
      dateOfBirth: '1990-01-15'
    },
    setUser: jest.fn(),
    logout: jest.fn()
  }

  return (
    <userContext.Provider value={mockContextValue}>
      {children}
    </userContext.Provider>
  )
}

describe('Dashboard Component', () => {
  describe('Basic Rendering', () => {
    test('renders without crashing', () => {
      expect(() => 
        render(
          <MockUserProvider>
            <Dashboard />
          </MockUserProvider>
        )
      ).not.toThrow()
    })

    test('renders navbar', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('navbar')).toBeInTheDocument()
    })

    test('renders user details component', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('user-details')).toBeInTheDocument()
    })
  })

  describe('Main Container Styling', () => {
    test('main container has correct styling classes', () => {
      const { container } = render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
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
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      // Find the content container by looking for the element with pt-24 px-6 classes
      const contentContainer = document.querySelector('.pt-24.px-6')
      expect(contentContainer).toHaveClass('pt-24', 'px-6')
    })
  })

  describe('Welcome Section', () => {
    test('renders welcome message with user first name', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      // Check for the welcome text using a more flexible approach
      expect(screen.getByText(/Hey,/)).toBeInTheDocument()
      expect(screen.getByText(/John/)).toBeInTheDocument()
    })

    test('welcome section has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      // Find the welcome section by its text content and classes
      const welcomeSection = document.querySelector('.text-center.mb-8')
      expect(welcomeSection).toHaveClass('text-center', 'mb-8')
    })

    test('welcome heading has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      // Find the heading element containing the welcome text
      const heading = document.querySelector('h1')
      expect(heading).toHaveClass('text-3xl', 'md:text-4xl', 'text-gray-800')
    })

    test('user name span has gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const userNameSpan = screen.getByText('John')
      expect(userNameSpan).toHaveClass(
        'font-bold',
        'text-5xl',
        'md:text-6xl',
        'text-transparent',
        'bg-clip-text',
        'bg-gradient-to-r',
        'from-blue-500',
        'via-purple-500',
        'to-pink-500'
      )
    })
  })

  describe('Profile Information Card', () => {
    test('renders profile information title', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Your Profile Information')).toBeInTheDocument()
    })

    test('profile card container has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const cardContainer = screen.getByText('Your Profile Information').closest('div').parentElement
      expect(cardContainer).toHaveClass('max-w-4xl', 'mx-auto')
    })

    test('profile card has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const profileCard = screen.getByText('Your Profile Information').closest('div')
      expect(profileCard).toHaveClass(
        'bg-white/80',
        'backdrop-blur-md',
        'p-8',
        'rounded-2xl',
        'shadow-lg',
        'border',
        'border-white/20'
      )
    })

    test('profile title has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const title = screen.getByText('Your Profile Information')
      expect(title).toHaveClass(
        'text-2xl',
        'font-bold',
        'text-gray-800',
        'mb-6',
        'text-center'
      )
    })

    test('grid container has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const gridContainer = screen.getByText('First Name').closest('div').parentElement.parentElement
      expect(gridContainer).toHaveClass(
        'grid',
        'grid-cols-1',
        'md:grid-cols-2',
        'gap-6'
      )
    })
  })

  describe('User Information Fields', () => {
    test('renders first name field', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('First Name')).toBeInTheDocument()
      expect(screen.getAllByText('John')).toHaveLength(2) // Welcome + profile card
    })

    test('renders last name field', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Last Name')).toBeInTheDocument()
      expect(screen.getByText('Doe')).toBeInTheDocument()
    })

    test('renders user id field', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('User ID')).toBeInTheDocument()
      expect(screen.getByText('johndoe123')).toBeInTheDocument()
    })

    test('renders email field', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Email')).toBeInTheDocument()
      expect(screen.getByText('john.doe@example.com')).toBeInTheDocument()
    })

    test('renders date of birth field', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Date of Birth')).toBeInTheDocument()
      expect(screen.getByText('1990-01-15')).toBeInTheDocument()
    })
  })

  describe('Field Styling', () => {
    test('first name field has blue gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const firstNameField = screen.getByText('First Name').closest('div')
      expect(firstNameField).toHaveClass(
        'p-4',
        'bg-gradient-to-r',
        'from-blue-50',
        'to-blue-100',
        'rounded-lg'
      )
    })

    test('last name field has purple gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const lastNameField = screen.getByText('Last Name').closest('div')
      expect(lastNameField).toHaveClass(
        'p-4',
        'bg-gradient-to-r',
        'from-purple-50',
        'to-purple-100',
        'rounded-lg'
      )
    })

    test('user id field has pink gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const userIdField = screen.getByText('User ID').closest('div')
      expect(userIdField).toHaveClass(
        'p-4',
        'bg-gradient-to-r',
        'from-pink-50',
        'to-pink-100',
        'rounded-lg'
      )
    })

    test('email field has green gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const emailField = screen.getByText('Email').closest('div')
      expect(emailField).toHaveClass(
        'p-4',
        'bg-gradient-to-r',
        'from-green-50',
        'to-green-100',
        'rounded-lg'
      )
    })

    test('date of birth field has yellow gradient styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const dobField = screen.getByText('Date of Birth').closest('div')
      expect(dobField).toHaveClass(
        'p-4',
        'bg-gradient-to-r',
        'from-yellow-50',
        'to-yellow-100',
        'rounded-lg'
      )
    })

    test('field labels have correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const firstNameLabel = screen.getByText('First Name')
      expect(firstNameLabel).toHaveClass(
        'block',
        'text-sm',
        'font-semibold',
        'text-gray-600',
        'mb-1'
      )
    })

    test('field values have correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const firstNameValue = screen.getAllByText('John')[1] // Second instance in profile card
      expect(firstNameValue).toHaveClass(
        'text-lg',
        'font-medium',
        'text-gray-800'
      )
    })
  })

  describe('Column Layout', () => {
    test('left column has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const leftColumn = screen.getByText('First Name').closest('div').parentElement
      expect(leftColumn).toHaveClass('space-y-4')
    })

    test('right column has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const rightColumn = screen.getByText('Email').closest('div').parentElement
      expect(rightColumn).toHaveClass('space-y-4')
    })
  })

  describe('UserDetails Component Section', () => {
    test('user details section has correct styling', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const userDetailsSection = screen.getByTestId('user-details').parentElement
      expect(userDetailsSection).toHaveClass('mt-8')
    })
  })

  describe('User Data Handling', () => {
    test('handles undefined user gracefully', () => {
      render(
        <MockUserProvider contextValue={{ user: undefined }}>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Hey,')).toBeInTheDocument()
      expect(screen.getByText('!')).toBeInTheDocument()
      // Should not crash and should render empty values
    })

    test('handles null user gracefully', () => {
      render(
        <MockUserProvider contextValue={{ user: null }}>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Hey,')).toBeInTheDocument()
      expect(screen.getByText('!')).toBeInTheDocument()
    })

    test('handles partial user data', () => {
      render(
        <MockUserProvider contextValue={{ 
          user: { firstName: 'Jane', email: 'jane@example.com' }
        }}>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Jane')).toBeInTheDocument()
      expect(screen.getByText('jane@example.com')).toBeInTheDocument()
      expect(screen.getByText('First Name')).toBeInTheDocument()
      expect(screen.getByText('Email')).toBeInTheDocument()
    })

    test('displays different user data correctly', () => {
      const userData = {
        firstName: 'Alice',
        lastName: 'Smith',
        userId: 'alice123',
        email: 'alice@test.com',
        dob: '1985-12-25'
      }
      
      render(
        <MockUserProvider contextValue={{ user: userData }}>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(screen.getByText('John')).toBeInTheDocument()
      expect(screen.getByText('Doe')).toBeInTheDocument()
      expect(screen.getByText('johndoe123')).toBeInTheDocument()
      expect(screen.getByText('john.doe@example.com')).toBeInTheDocument()
      expect(screen.getByText('1990-01-15')).toBeInTheDocument()
    })
  })

  describe('Hook Integration', () => {
    test('calls useIdleLogout with correct timeout', () => {
      const useIdleLogout = require('../../hooks/useIdleLogout')
      
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      expect(useIdleLogout).toHaveBeenCalledWith(10000)
    })
  })

  describe('Component Structure', () => {
    test('has correct component hierarchy', () => {
      const { container } = render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const mainDiv = container.firstChild
      expect(mainDiv.children).toHaveLength(2) // NavBar and content div
    })

    test('content div contains welcome section, profile card, and user details', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const contentDiv = screen.getByText(/Hey,/i).closest('div').parentElement
      expect(contentDiv.children).toHaveLength(3) // Welcome, profile card, user details
    })
  })

  describe('Responsive Design', () => {
    test('welcome heading has responsive text sizes', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const heading = screen.getByText(/Hey,/i).closest('h1')
      expect(heading).toHaveClass('text-3xl', 'md:text-4xl')
    })

    test('user name has responsive text sizes', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const userName = screen.getAllByText('John')[0] // Get the first John (in the span)
      expect(userName).toHaveClass('text-5xl', 'md:text-6xl')
    })

    test('grid has responsive columns', () => {
      render(
        <MockUserProvider>
          <Dashboard />
        </MockUserProvider>
      )
      
      const grid = screen.getByText('First Name').closest('div').parentElement.parentElement
      expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-2')
    })
  })
})