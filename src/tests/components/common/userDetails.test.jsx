import React from 'react'
import { render, screen } from '@testing-library/react'
import UserDetails from '../../../components/common/UserDetails'

// Mock UserProvider context
jest.mock('../../../context/UserProvider', () => ({
  useUser: () => ({
    user: {
      name: 'Sis Bakk',
      userId: 'sidh9',
      email: 'sid@outw.com',
      dateOfBirth: '2004-05-19'
    }
  })
}))

describe('UserDetails Component', () => {
  describe('Basic Rendering', () => {
    test('renders without crashing', () => {
      expect(() => render(<UserDetails />)).not.toThrow()
    })

    test('renders user details container', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
    })
  })

  describe('User Information Display', () => {
    test('displays user full name', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
    })

    test('displays user ID', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('User ID: sidh9')).toBeInTheDocument()
    })

    test('displays email address', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('sid@outw.com')).toBeInTheDocument()
    })

    test('displays date of birth', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('2004-05-19')).toBeInTheDocument()
    })

    test('displays email label', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('Email:')).toBeInTheDocument()
    })

    test('displays date of birth label', () => {
      render(<UserDetails />)
      
      expect(screen.getByText('Date of Birth:')).toBeInTheDocument()
    })
  })

  describe('Component Structure', () => {
    test('user details have correct styling', () => {
      render(<UserDetails />)
      
      const container = screen.getByText('Sis Bakk').closest('div').parentElement.parentElement
      expect(container).toHaveClass('max-w-sm', 'mx-auto', 'mt-10', 'p-8', 'rounded-2xl', 'shadow-2xl', 'bg-white')
    })

    test('user name has correct styling', () => {
      render(<UserDetails />)
      
      const userName = screen.getByText(/Sis.*Bakk/i)
      expect(userName).toHaveClass('m-0', 'text-2xl', 'font-bold', 'text-blue-700', 'tracking-wide')
    })

    test('user info section has correct styling', () => {
      render(<UserDetails />)
      
      const infoSection = document.querySelector('.border-t.border-gray-200.pt-6')
      expect(infoSection).toHaveClass('border-t', 'border-gray-200', 'pt-6')
    })

    test('info items have correct styling', () => {
      render(<UserDetails />)
      
      const emailElement = screen.getByText(/sid@outw\.com/i)
      const emailItem = emailElement.closest('p')
      expect(emailItem).toHaveClass('mb-3', 'text-gray-800', 'flex', 'items-center')
    })

    test('labels have correct styling', () => {
      render(<UserDetails />)
      
      const emailLabel = screen.getByText('Email:')
      expect(emailLabel).toHaveClass('mr-1')
    })

    test('values have correct styling', () => {
      render(<UserDetails />)
      
      const emailValue = screen.getByText(/sid@outw\.com/i)
      const emailContainer = emailValue.closest('p')
      expect(emailContainer).toHaveClass('mb-3', 'text-gray-800', 'flex', 'items-center')
    })
  })

  describe('User Data Integration', () => {
    test('displays all required user information', () => {
      render(<UserDetails />)
      
      // Check all user data is present
      expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
      expect(screen.getByText('User ID: sidh9')).toBeInTheDocument()
      expect(screen.getByText('sid@outw.com')).toBeInTheDocument()
      expect(screen.getByText('2004-05-19')).toBeInTheDocument()
    })

    test('renders user context correctly', () => {
      render(<UserDetails />)
      
      // Verify context integration
      expect(screen.getByText(/Sis.*Bakk/i)).toBeInTheDocument()
      expect(screen.getByText(/User ID:.*sidh9/i)).toBeInTheDocument()
    })
  })
})
//       render(<UserDetails />)
      
//       expect(screen.getByText('Date of Birth:')).toBeInTheDocument()
//     })
//   })

//   describe('Avatar Image', () => {
//     test('renders user avatar image', () => {
//       render(<UserDetails />)
      
//       const avatar = screen.getByRole('img', { name: 'User Avatar' })
//       expect(avatar).toBeInTheDocument()
//     })

//     test('avatar has correct src URL', () => {
//       render(<UserDetails />)
      
//       const avatar = screen.getByRole('img', { name: 'User Avatar' })
//       expect(avatar).toHaveAttribute('src', 'https://randomuser.me/api/portraits/men/75.jpg')
//     })

//     test('avatar has correct alt text', () => {
//       render(<UserDetails />)
      
//       const avatar = screen.getByAltText('User Avatar')
//       expect(avatar).toBeInTheDocument()
//     })

//     test('avatar has correct styling classes', () => {
//       render(<UserDetails />)
      
//       const avatar = screen.getByRole('img', { name: 'User Avatar' })
//       expect(avatar).toHaveClass(
//         'w-20',
//         'h-20',
//         'rounded-full',
//         'object-cover',
//         'mr-6',
//         'border-4',
//         'border-blue-600',
//         'shadow-lg'
//       )
//     })
//   })

//   describe('Container Styling', () => {
//     test('main container has correct styling classes', () => {
//       render(<UserDetails />)
      
//       const mainContainer = screen.getByText('Sis Bakk').closest('div').parentElement.parentElement
//       expect(mainContainer).toHaveClass(
//         'max-w-sm',
//         'mx-auto',
//         'mt-10',
//         'p-8',
//         'rounded-2xl',
//         'shadow-2xl',
//         'bg-white',
//         'font-sans',
//         'transition-all',
//         'hover:scale-105',
//         'hover:shadow-blue-200'
//       )
//     })

//     test('header section has correct styling', () => {
//       render(<UserDetails />)
      
//       const headerSection = screen.getByText('Sis Bakk').closest('div').parentElement
//       expect(headerSection).toHaveClass('flex', 'items-center', 'mb-6')
//     })

//     test('details section has correct styling', () => {
//       render(<UserDetails />)
      
//       const detailsSection = screen.getByText('Email:').closest('div').parentElement
//       expect(detailsSection).toHaveClass('border-t', 'border-gray-200', 'pt-6')
//     })
//   })

//   describe('Text Styling', () => {
//     test('user name has correct styling', () => {
//       render(<UserDetails />)
      
//       const userName = screen.getByText('Sis Bakk')
//       expect(userName).toHaveClass(
//         'm-0',
//         'text-2xl',
//         'font-bold',
//         'text-blue-700',
//         'tracking-wide'
//       )
//     })

//     test('user ID has correct styling', () => {
//       render(<UserDetails />)
      
//       const userIdElement = screen.getByText('User ID: sidh9')
//       expect(userIdElement).toHaveClass(
//         'mt-1',
//         'text-gray-600',
//         'text-base',
//         'font-medium'
//       )
//     })

//     test('email paragraph has correct styling', () => {
//       render(<UserDetails />)
      
//       const emailParagraph = screen.getByText('Email:').closest('p')
//       expect(emailParagraph).toHaveClass(
//         'mb-3',
//         'text-gray-800',
//         'flex',
//         'items-center'
//       )
//     })

//     test('date of birth paragraph has correct styling', () => {
//       render(<UserDetails />)
      
//       const dobParagraph = screen.getByText('Date of Birth:').closest('p')
//       expect(dobParagraph).toHaveClass(
//         'mb-3',
//         'text-gray-800',
//         'flex',
//         'items-center'
//       )
//     })
//   })

//   describe('SVG Icons', () => {
//     test('email icon is present', () => {
//       render(<UserDetails />)
      
//       const emailIcon = screen.getByText('Email:').parentElement.querySelector('svg')
//       expect(emailIcon).toBeInTheDocument()
//     })

//     test('date of birth icon is present', () => {
//       render(<UserDetails />)
      
//       const dobIcon = screen.getByText('Date of Birth:').parentElement.querySelector('svg')
//       expect(dobIcon).toBeInTheDocument()
//     })

//     test('email icon has correct classes', () => {
//       render(<UserDetails />)
      
//       const emailIcon = screen.getByText('Email:').parentElement.querySelector('svg')
//       expect(emailIcon).toHaveClass('w-5', 'h-5')
//     })

//     test('date of birth icon has correct classes', () => {
//       render(<UserDetails />)
      
//       const dobIcon = screen.getByText('Date of Birth:').parentElement.querySelector('svg')
//       expect(dobIcon).toHaveClass('w-5', 'h-5')
//     })

//     test('email icon container has blue color', () => {
//       render(<UserDetails />)
      
//       const emailIconContainer = screen.getByText('Email:').parentElement.querySelector('span')
//       expect(emailIconContainer).toHaveClass('text-blue-600')
//     })

//     test('date of birth icon container has green color', () => {
//       render(<UserDetails />)
      
//       const dobIconContainer = screen.getByText('Date of Birth:').parentElement.querySelector('span')
//       expect(dobIconContainer).toHaveClass('text-green-600')
//     })
//   })

//   describe('Static Data', () => {
//     test('displays hardcoded user data consistently', () => {
//       const { unmount } = render(<UserDetails />)
//       expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
//       unmount()
      
//       render(<UserDetails />)
//       expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
//       expect(screen.getByText('sidh9')).toBeInTheDocument()
//       expect(screen.getByText('sid@outw.com')).toBeInTheDocument()
//       expect(screen.getByText('2004-05-19')).toBeInTheDocument()
//     })

//     test('user object contains expected properties', () => {
//       render(<UserDetails />)
      
//       // Test that all expected user data is displayed
//       expect(screen.getByText('Sis')).toBeInTheDocument()
//       expect(screen.getByText('Bakk')).toBeInTheDocument()
//       expect(screen.getByText(/sidh9/)).toBeInTheDocument()
//       expect(screen.getByText(/sid@outw\.com/)).toBeInTheDocument()
//       expect(screen.getByText(/2004-05-19/)).toBeInTheDocument()
//     })
//   })

//   describe('Component Structure', () => {
//     test('has proper nested structure', () => {
//       const { container } = render(<UserDetails />)
      
//       const mainDiv = container.firstChild
//       expect(mainDiv.children).toHaveLength(2) // header div and details div
//     })

//     test('header section contains avatar and text info', () => {
//       render(<UserDetails />)
      
//       const headerSection = screen.getByRole('img', { name: 'User Avatar' }).parentElement
//       expect(headerSection.children).toHaveLength(2) // img and div with text
//     })

//     test('details section contains email and date of birth', () => {
//       render(<UserDetails />)
      
//       const detailsSection = screen.getByText('Email:').closest('div').parentElement
//       expect(detailsSection.children).toHaveLength(2) // email p and dob p
//     })
//   })

//   describe('Accessibility', () => {
//     test('image has proper alt text for screen readers', () => {
//       render(<UserDetails />)
      
//       const avatar = screen.getByRole('img')
//       expect(avatar).toHaveAttribute('alt', 'User Avatar')
//     })

//     test('content is accessible via text content', () => {
//       render(<UserDetails />)
      
//       expect(screen.getByText('Sis Bakk')).toBeInTheDocument()
//       expect(screen.getByText(/User ID:/)).toBeInTheDocument()
//       expect(screen.getByText(/Email:/)).toBeInTheDocument()
//       expect(screen.getByText(/Date of Birth:/)).toBeInTheDocument()
//     })
//   })
// })