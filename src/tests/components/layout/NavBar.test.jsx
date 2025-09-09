import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NavBar from '../../../components/layout/NavBar'
import { userContext } from '../../../context/UserProvider'

// Mock child components
jest.mock('../../../components/common/Button', () => {
  return function MockButton({ title, onClick }) {
    return (
      <button onClick={onClick} data-testid={`button-${title.toLowerCase().replace(' ', '-')}`}>
        {title}
      </button>
    )
  }
})

jest.mock('../../../components/common/ImageLogo', () => {
  return function MockImageLogo() {
    return <div data-testid="image-logo">Logo</div>
  }
})

const MockUserProvider = ({ children, contextValue = {} }) => {
  const defaultValue = {
    handleLogin: jest.fn(),
    handleSignup: jest.fn(),
    handleLogout: jest.fn(),
    buttonStatus: 'loginSignup',
    ...contextValue
  }
  
  return (
    <userContext.Provider value={defaultValue}>
      {children}
    </userContext.Provider>
  )
}

describe('NavBar Component', () => {
  describe('Basic Rendering', () => {
    test('renders without crashing', () => {
      expect(() => 
        render(
          <MockUserProvider>
            <NavBar />
          </MockUserProvider>
        )
      ).not.toThrow()
    })

    test('renders image logo', () => {
      render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('image-logo')).toBeInTheDocument()
    })

    test('renders navigation container', () => {
      const { container } = render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const navContainer = container.firstChild
      expect(navContainer).toBeInTheDocument()
    })
  })

  describe('Container Styling', () => {
    test('main container has correct styling classes', () => {
      const { container } = render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const navContainer = container.firstChild
      expect(navContainer).toHaveClass(
        'fixed',
        'top-0',
        'left-0',
        'w-full',
        'flex',
        'items-center',
        'justify-between',
        'p-2',
        'bg-gradient-to-r',
        'from-blue-300/60',
        'via-purple-300/50',
        'to-pink-300/60',
        'backdrop-blur-md',
        'shadow-xl',
        'border-b',
        'border-white/10',
        'z-50'
      )
    })

    test('button container has correct styling classes', () => {
      render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const buttonContainer = screen.getByTestId('button-log-in').parentElement
      expect(buttonContainer).toHaveClass('flex', 'items-center', 'gap-3')
    })
  })

  describe('Button Status: loginSignup', () => {
    test('renders both Log In and Sign Up buttons when buttonStatus is loginSignup', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'loginSignup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-in')).toBeInTheDocument()
      expect(screen.getByTestId('button-sign-up')).toBeInTheDocument()
      expect(screen.queryByTestId('button-log-out')).not.toBeInTheDocument()
    })

    test('Log In button calls handleLogin when clicked', async () => {
      const user = userEvent.setup()
      const mockHandleLogin = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'loginSignup',
          handleLogin: mockHandleLogin 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const loginButton = screen.getByTestId('button-log-in')
      await user.click(loginButton)
      
      expect(mockHandleLogin).toHaveBeenCalledTimes(1)
    })

    test('Sign Up button calls handleSignup when clicked', async () => {
      const user = userEvent.setup()
      const mockHandleSignup = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'loginSignup',
          handleSignup: mockHandleSignup 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const signupButton = screen.getByTestId('button-sign-up')
      await user.click(signupButton)
      
      expect(mockHandleSignup).toHaveBeenCalledTimes(1)
    })
  })

  describe('Button Status: login', () => {
    test('renders only Log In button when buttonStatus is login', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'login' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-in')).toBeInTheDocument()
      expect(screen.queryByTestId('button-sign-up')).not.toBeInTheDocument()
      expect(screen.queryByTestId('button-log-out')).not.toBeInTheDocument()
    })

    test('Log In button calls handleLogin when clicked in login status', async () => {
      const user = userEvent.setup()
      const mockHandleLogin = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'login',
          handleLogin: mockHandleLogin 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const loginButton = screen.getByTestId('button-log-in')
      await user.click(loginButton)
      
      expect(mockHandleLogin).toHaveBeenCalledTimes(1)
    })
  })

  describe('Button Status: signup', () => {
    test('renders only Sign Up button when buttonStatus is signup', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'signup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-sign-up')).toBeInTheDocument()
      expect(screen.queryByTestId('button-log-in')).not.toBeInTheDocument()
      expect(screen.queryByTestId('button-log-out')).not.toBeInTheDocument()
    })

    test('Sign Up button calls handleSignup when clicked in signup status', async () => {
      const user = userEvent.setup()
      const mockHandleSignup = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'signup',
          handleSignup: mockHandleSignup 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const signupButton = screen.getByTestId('button-sign-up')
      await user.click(signupButton)
      
      expect(mockHandleSignup).toHaveBeenCalledTimes(1)
    })
  })

  describe('Button Status: default (logout)', () => {
    test('renders only Log Out button when buttonStatus is not loginSignup, login, or signup', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'loggedIn' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-out')).toBeInTheDocument()
      expect(screen.queryByTestId('button-log-in')).not.toBeInTheDocument()
      expect(screen.queryByTestId('button-sign-up')).not.toBeInTheDocument()
    })

    test('renders Log Out button when buttonStatus is undefined', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: undefined }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-out')).toBeInTheDocument()
    })

    test('renders Log Out button when buttonStatus is null', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: null }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-out')).toBeInTheDocument()
    })

    test('renders Log Out button when buttonStatus is empty string', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: '' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-out')).toBeInTheDocument()
    })

    test('Log Out button calls handleLogout when clicked', async () => {
      const user = userEvent.setup()
      const mockHandleLogout = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'loggedIn',
          handleLogout: mockHandleLogout 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const logoutButton = screen.getByTestId('button-log-out')
      await user.click(logoutButton)
      
      expect(mockHandleLogout).toHaveBeenCalledTimes(1)
    })
  })

  describe('Component Structure', () => {
    test('contains ImageLogo and button container as direct children', () => {
      const { container } = render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const navContainer = container.firstChild
      expect(navContainer.children).toHaveLength(2)
      
      expect(screen.getByTestId('image-logo')).toBeInTheDocument()
      expect(screen.getByTestId('button-log-in').parentElement).toBeInTheDocument()
    })

    test('ImageLogo is the first child', () => {
      const { container } = render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const navContainer = container.firstChild
      const firstChild = navContainer.firstChild
      expect(firstChild).toContainElement(screen.getByTestId('image-logo'))
    })

    test('button container is the second child', () => {
      const { container } = render(
        <MockUserProvider>
          <NavBar />
        </MockUserProvider>
      )
      
      const navContainer = container.firstChild
      const secondChild = navContainer.lastChild
      expect(secondChild).toContainElement(screen.getByTestId('button-log-in'))
    })
  })

  describe('Button Integration', () => {
    test('passes correct title prop to Log In button', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'login' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const loginButton = screen.getByTestId('button-log-in')
      expect(loginButton).toHaveTextContent('Log In')
    })

    test('passes correct title prop to Sign Up button', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'signup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const signupButton = screen.getByTestId('button-sign-up')
      expect(signupButton).toHaveTextContent('Sign Up')
    })

    test('passes correct title prop to Log Out button', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'loggedIn' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const logoutButton = screen.getByTestId('button-log-out')
      expect(logoutButton).toHaveTextContent('Log Out')
    })
  })

  describe('Context Integration', () => {
    test('uses handleLogin from context', () => {
      const mockHandleLogin = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'login',
          handleLogin: mockHandleLogin 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const loginButton = screen.getByTestId('button-log-in')
      fireEvent.click(loginButton)
      
      expect(mockHandleLogin).toHaveBeenCalled()
    })

    test('uses handleSignup from context', () => {
      const mockHandleSignup = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'signup',
          handleSignup: mockHandleSignup 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const signupButton = screen.getByTestId('button-sign-up')
      fireEvent.click(signupButton)
      
      expect(mockHandleSignup).toHaveBeenCalled()
    })

    test('uses handleLogout from context', () => {
      const mockHandleLogout = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ 
          buttonStatus: 'loggedIn',
          handleLogout: mockHandleLogout 
        }}>
          <NavBar />
        </MockUserProvider>
      )
      
      const logoutButton = screen.getByTestId('button-log-out')
      fireEvent.click(logoutButton)
      
      expect(mockHandleLogout).toHaveBeenCalled()
    })

    test('responds to buttonStatus changes', () => {
      const { rerender } = render(
        <MockUserProvider contextValue={{ buttonStatus: 'login' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('button-log-in')).toBeInTheDocument()
      expect(screen.queryByTestId('button-sign-up')).not.toBeInTheDocument()
      
      rerender(
        <MockUserProvider contextValue={{ buttonStatus: 'signup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      expect(screen.queryByTestId('button-log-in')).not.toBeInTheDocument()
      expect(screen.getByTestId('button-sign-up')).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    test('handles missing context functions gracefully', () => {
      expect(() => 
        render(
          <MockUserProvider contextValue={{ 
            buttonStatus: 'login',
            handleLogin: undefined 
          }}>
            <NavBar />
          </MockUserProvider>
        )
      ).not.toThrow()
    })

    test('handles unknown buttonStatus values', () => {
      render(
        <MockUserProvider contextValue={{ buttonStatus: 'unknown' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      // Should default to logout button
      expect(screen.getByTestId('button-log-out')).toBeInTheDocument()
      expect(screen.queryByTestId('button-log-in')).not.toBeInTheDocument()
      expect(screen.queryByTestId('button-sign-up')).not.toBeInTheDocument()
    })
  })

  describe('Conditional Rendering Logic', () => {
    test('renders exactly one button group based on buttonStatus', () => {
      // Test loginSignup status
      const { rerender } = render(
        <MockUserProvider contextValue={{ buttonStatus: 'loginSignup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      let buttons = screen.getAllByRole('button')
      expect(buttons).toHaveLength(2) // Log In and Sign Up
      
      // Test login status
      rerender(
        <MockUserProvider contextValue={{ buttonStatus: 'login' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      buttons = screen.getAllByRole('button')
      expect(buttons).toHaveLength(1) // Only Log In
      
      // Test signup status
      rerender(
        <MockUserProvider contextValue={{ buttonStatus: 'signup' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      buttons = screen.getAllByRole('button')
      expect(buttons).toHaveLength(1) // Only Sign Up
      
      // Test default (logout) status
      rerender(
        <MockUserProvider contextValue={{ buttonStatus: 'other' }}>
          <NavBar />
        </MockUserProvider>
      )
      
      buttons = screen.getAllByRole('button')
      expect(buttons).toHaveLength(1) // Only Log Out
    })
  })
})