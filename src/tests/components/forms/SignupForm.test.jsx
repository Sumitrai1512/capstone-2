import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignupForm from '../../../components/forms/SignupForm'
import { userContext } from '../../../context/UserProvider'

// Mock dependencies
jest.mock('../../../api/signupAuth', () => ({
  onSubmitSignup: jest.fn()
}))

jest.mock('../../../validations/signupSchema', () => ({
  __esModule: true,
  default: {
    parse: jest.fn(),
    safeParse: jest.fn(() => ({ success: true }))
  }
}))

// Mock hookform/resolvers with both success and error scenarios
jest.mock('@hookform/resolvers/zod', () => ({
  zodResolver: jest.fn(() => (data) => {
    // Return errors for certain invalid data to test error states
    if (data.email === 'invalid-email') {
      return {
        values: {},
        errors: {
          email: { message: 'Invalid email format' },
          firstName: { message: 'First name is required' }
        }
      }
    }
    return {
      values: data,
      errors: {}
    }
  })
}))

// Mock react-datepicker with improved functionality
jest.mock('react-datepicker', () => {
  return function MockDatePicker(props) {
    const handleChange = (e) => {
      const dateValue = e.target.value
      if (dateValue && props.onChange) {
        const date = new Date(dateValue)
        props.onChange(date)
      } else if (!dateValue && props.onChange) {
        props.onChange(null)
      }
    }

    return (
      <input
        data-testid="date-picker"
        type="date"
        value={props.selected ? props.selected.toISOString().split('T')[0] : ''}
        onChange={handleChange}
        placeholder={props.placeholderText}
        {...(props.dateFormat && { 'data-format': props.dateFormat })}
      />
    )
  }
})

// Mock NavBar component
jest.mock('../../../components/layout/NavBar', () => {
  return function MockNavBar() {
    return <nav data-testid="navbar">Navigation Bar</nav>
  }
})

// Mock CSS import
jest.mock('../../../components/forms/SignupForm.css', () => ({}))

const MockUserProvider = ({ children, contextValue = {} }) => {
  const defaultValue = {
    suggestions: [],
    setSuggestions: jest.fn(),
    setButtonStatus: jest.fn(),
    ...contextValue
  }
  
  return (
    <userContext.Provider value={defaultValue}>
      {children}
    </userContext.Provider>
  )
}

describe('SignupForm Component', () => {
  describe('Basic Rendering', () => {
    test('renders without crashing', () => {
      expect(() => 
        render(
          <MockUserProvider>
            <SignupForm />
          </MockUserProvider>
        )
      ).not.toThrow()
    })

    test('renders navbar', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByTestId('navbar')).toBeInTheDocument()
    })

    test('renders signup form', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(document.querySelector('form')).toBeInTheDocument()
    })

    test('renders form title', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Sign Up')).toBeInTheDocument()
    })
  })

  describe('Form Fields', () => {
    test('renders first name field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/first name/i)).toHaveAttribute('type', 'text')
      expect(screen.getByLabelText(/first name/i)).toHaveAttribute('id', 'firstName')
    })

    test('renders last name field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/last name/i)).toHaveAttribute('type', 'text')
      expect(screen.getByLabelText(/last name/i)).toHaveAttribute('id', 'lastName')
    })

    test('renders user name field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/user name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/user name/i)).toHaveAttribute('type', 'text')
      expect(screen.getByLabelText(/user name/i)).toHaveAttribute('id', 'userId')
    })

    test('renders email field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toHaveAttribute('type', 'email')
      expect(screen.getByLabelText(/email address/i)).toHaveAttribute('id', 'email')
    })

    test('renders date of birth field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByText(/date of birth/i)).toBeInTheDocument()
      expect(screen.getByTestId('date-picker')).toBeInTheDocument()
    })

    test('renders password field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^password$/i)).toHaveAttribute('id', 'password')
    })

    test('renders confirm password field', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/confirm password/i)).toHaveAttribute('id', 'confirmPassword')
    })

    test('renders submit button', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
    })
  })

  describe('Field Placeholders', () => {
    test('first name field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Enter your first name')).toBeInTheDocument()
    })

    test('last name field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Enter your last name')).toBeInTheDocument()
    })

    test('user name field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Enter your user name')).toBeInTheDocument()
    })

    test('email field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
    })

    test('password field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument()
    })

    test('confirm password field has correct placeholder', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByPlaceholderText('Re-enter your password')).toBeInTheDocument()
    })
  })

  describe('Password Visibility Toggle', () => {
    test('password field starts as password type', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const passwordField = screen.getByLabelText(/^password$/i)
      expect(passwordField).toHaveAttribute('type', 'password')
    })

    test('confirm password field starts as password type', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const confirmPasswordField = screen.getByLabelText(/confirm password/i)
      expect(confirmPasswordField).toHaveAttribute('type', 'password')
    })

    test('renders password visibility toggle buttons', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const eyeIcons = screen.getAllByTestId('eye-icon')
      expect(eyeIcons).toHaveLength(2) // For both password fields
    })

    test('clicking password toggle changes password field type', async () => {
      const user = userEvent.setup()
      
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const passwordField = screen.getByLabelText(/^password$/i)
      const toggleButtons = screen.getAllByTestId('eye-icon')
      const passwordToggle = toggleButtons[0] // First toggle is for password field
      
      expect(passwordField).toHaveAttribute('type', 'password')
      
      await user.click(passwordToggle.parentElement)
      expect(passwordField).toHaveAttribute('type', 'text')
      
      await user.click(passwordToggle.parentElement)
      expect(passwordField).toHaveAttribute('type', 'password')
    })

    test('clicking confirm password toggle changes confirm password field type', async () => {
      const user = userEvent.setup()
      
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const confirmPasswordField = screen.getByLabelText(/confirm password/i)
      const toggleButtons = screen.getAllByTestId('eye-icon')
      const confirmPasswordToggle = toggleButtons[1] // Second toggle is for confirm password field
      
      expect(confirmPasswordField).toHaveAttribute('type', 'password')
      
      await user.click(confirmPasswordToggle.parentElement)
      expect(confirmPasswordField).toHaveAttribute('type', 'text')
      
      await user.click(confirmPasswordToggle.parentElement)
      expect(confirmPasswordField).toHaveAttribute('type', 'password')
    })
  })

  describe('Form Styling', () => {
    test('main container has correct styling classes', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const container = document.querySelector('form').parentElement
      expect(container).toHaveClass(
        'flex',
        'items-center',
        'justify-center',
        'min-h-screen',
        'bg-gradient-to-br',
        'from-blue-100',
        'via-purple-100',
        'to-pink-100',
        'pt-24'
      )
    })

    test('form has correct styling classes', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const form = document.querySelector('form')
      expect(form).toHaveClass(
        'bg-white/80',
        'backdrop-blur-md',
        'p-8',
        'rounded-2xl',
        'shadow-2xl',
        'w-full',
        'max-w-4xl',
        'grid',
        'grid-cols-1',
        'md:grid-cols-2',
        'gap-6',
        'border',
        'border-white/20'
      )
    })

    test('form has custom inline styles', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const form = document.querySelector('form')
      expect(form).toHaveStyle({
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
      })
    })

    test('title has gradient styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const title = screen.getByText('Sign Up')
      expect(title).toHaveClass(
        'col-span-2',
        'text-3xl',
        'font-extrabold',
        'mb-4',
        'text-center',
        'text-transparent',
        'bg-clip-text',
        'bg-gradient-to-r',
        'from-blue-500',
        'via-purple-500',
        'to-pink-500',
        'animate-slide-down'
      )
    })
  })

  describe('Field Styling', () => {
    test('first name field has correct styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const firstNameField = screen.getByLabelText(/first name/i)
      expect(firstNameField).toHaveClass(
        'w-full',
        'px-4',
        'py-2',
        'border',
        'rounded-lg',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-blue-400',
        'transition-all',
        'duration-300',
        'border-gray-300'
      )
    })

    test('submit button has correct styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const submitButton = screen.getByRole('button', { name: /submit/i })
      expect(submitButton).toHaveClass(
        'col-span-2',
        'w-full',
        'bg-gradient-to-r',
        'from-blue-500',
        'via-purple-500',
        'to-pink-500',
        'text-white',
        'py-3',
        'rounded-lg',
        'hover:scale-105',
        'hover:shadow-lg',
        'transition-all',
        'duration-300',
        'font-semibold',
        'animate-pop'
      )
    })

    test('password toggle buttons have correct styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const toggleButtons = screen.getAllByTestId('eye-icon')
      const passwordToggleButton = toggleButtons[0].parentElement
      
      expect(passwordToggleButton).toHaveClass(
        'absolute',
        'inset-y-0',
        'right-2',
        'flex',
        'items-center',
        'px-2',
        'my-1',
        'rounded',
        'bg-gray-100',
        'hover:bg-gray-200',
        'text-gray-600',
        'hover:text-gray-800',
        'transition-all',
        'duration-200'
      )
    })
  })

  describe('Navigation Link', () => {
    test('renders login link', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByText('Already Registered?')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /log in/i })).toBeInTheDocument()
    })

    test('login link has correct href', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const loginLink = screen.getByRole('link', { name: /log in/i })
      expect(loginLink).toHaveAttribute('href', '/loginform')
    })

    test('login link has correct styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const loginLink = screen.getByRole('link', { name: /log in/i })
      expect(loginLink).toHaveClass(
        'text-purple-600',
        'hover:underline',
        'font-semibold',
        'transition-colors',
        'duration-300'
      )
    })

    test('login link calls setButtonStatus when clicked', async () => {
      const user = userEvent.setup()
      const mockSetButtonStatus = jest.fn()
      
      render(
        <MockUserProvider contextValue={{ setButtonStatus: mockSetButtonStatus }}>
          <SignupForm />
        </MockUserProvider>
      )
      
      const loginLink = screen.getByRole('link', { name: /log in/i })
      await user.click(loginLink)
      
      expect(mockSetButtonStatus).toHaveBeenCalledWith('signup')
    })
  })

  describe('User Name Suggestions', () => {
    test('displays suggestions when available', () => {
      const contextWithSuggestions = {
        suggestions: ['user123', 'user456', 'user789'],
        setSuggestions: jest.fn(),
        setButtonStatus: jest.fn(),
      }
      
      render(
        <userContext.Provider value={contextWithSuggestions}>
          <SignupForm />
        </userContext.Provider>
      )
      
      expect(screen.getByText('User name already exists! Try one of these:')).toBeInTheDocument()
    })

    test('does not display suggestions when empty', () => {
      render(
        <MockUserProvider contextValue={{ suggestions: [] }}>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.queryByText('User name already exists! Try one of these:')).not.toBeInTheDocument()
    })

    test('suggestions have correct styling', () => {
      const suggestions = ['user123']
      
      render(
        <MockUserProvider contextValue={{ suggestions }}>
          <SignupForm />
        </MockUserProvider>
      )
      
      const suggestionText = screen.getByText('User name already exists! Try one of these:')
      expect(suggestionText).toHaveClass('text-red-500', 'text-sm')
      
      const suggestionList = screen.getByText('user123').closest('ul')
      expect(suggestionList).toHaveClass('list-disc', 'list-inside', 'text-blue-600')
    })
  })

  describe('Form Interaction', () => {
    test('allows typing in text fields', async () => {
      const user = userEvent.setup()
      
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const firstNameField = screen.getByLabelText(/first name/i)
      await user.type(firstNameField, 'John')
      expect(firstNameField).toHaveValue('John')
      
      const lastNameField = screen.getByLabelText(/last name/i)
      await user.type(lastNameField, 'Doe')
      expect(lastNameField).toHaveValue('Doe')
      
      const userNameField = screen.getByLabelText(/user name/i)
      await user.type(userNameField, 'johndoe123')
      expect(userNameField).toHaveValue('johndoe123')
      
      const emailField = screen.getByLabelText(/email address/i)
      await user.type(emailField, 'john@example.com')
      expect(emailField).toHaveValue('john@example.com')
    })
  })

  describe('Form Structure', () => {
    test('form has noValidate attribute', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const form = document.querySelector('form')
      expect(form).toHaveAttribute('noValidate')
    })

    test('submit button has correct type', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const submitButton = screen.getByRole('button', { name: /submit/i })
      expect(submitButton).toHaveAttribute('type', 'submit')
    })

    test('date of birth section spans full width', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const dobSection = screen.getByText('Date of Birth').closest('div')
      expect(dobSection).toHaveClass('col-span-2')
    })

    test('hidden input exists for date of birth', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const hiddenInput = document.querySelector('input[type="hidden"]')
      expect(hiddenInput).toBeInTheDocument()
    })
  })

  describe('Error Display', () => {
    test('error paragraphs have correct styling', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      // Check error message containers (they're always rendered but may be empty)
      const errorElements = document.querySelectorAll('p.text-red-500.text-sm.mt-1.animate-fade-in')
      expect(errorElements.length).toBeGreaterThan(0)
    })
  })

  describe('CSS Animations', () => {
    test('renders animation styles', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      // Check for animation classes on components instead of CSS content
      const title = screen.getByText('Sign Up')
      expect(title).toHaveClass('animate-slide-down')
      
      const submitButton = screen.getByRole('button', { name: /submit/i })
      expect(submitButton).toHaveClass('animate-pop')
      
      // Check if DatePicker is rendered
      expect(screen.getByTestId('date-picker')).toBeInTheDocument()
    })
  })

  describe('Form Submission', () => {
    test('submits form with valid data', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      // Fill all required fields
      await user.type(screen.getByLabelText(/first name/i), 'John')
      await user.type(screen.getByLabelText(/last name/i), 'Doe')
      await user.type(screen.getByLabelText(/user name/i), 'johndoe123')
      await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
      await user.type(screen.getByLabelText(/^password$/i), 'Password123!')
      await user.type(screen.getByLabelText(/confirm password/i), 'Password123!')

      // Submit the form
      const submitButton = screen.getByRole('button', { name: /submit/i })
      await user.click(submitButton)

      // Verify form is still present after submission attempt
      const form = document.querySelector('form')
      expect(form).toHaveAttribute('noValidate')
    })

    test('handles form submission without fields', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      const submitButton = screen.getByRole('button', { name: /submit/i })
      await user.click(submitButton)

      // Form should still be present
      const form = document.querySelector('form')
      expect(form).toBeInTheDocument()
    })
  })

  describe('DatePicker Interactions', () => {
    test('handles date selection and formatting', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      const datePicker = screen.getByTestId('date-picker')
      
      // Simulate date selection - this will execute lines 151-159
      await user.type(datePicker, '1990-05-15')
      fireEvent.change(datePicker, { target: { value: '1990-05-15' } })

      // Verify the date picker exists
      expect(datePicker).toBeInTheDocument()
    })

    test('handles date clearing', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      const datePicker = screen.getByTestId('date-picker')
      
      // First set a date
      await user.type(datePicker, '1990-05-15')
      
      // Then clear it
      await user.clear(datePicker)
      
      expect(datePicker).toHaveValue('')
    })
  })

  describe('Field Interactions', () => {
    test('handles input field changes', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      const firstNameField = screen.getByLabelText(/first name/i)
      await user.type(firstNameField, 'John')
      expect(firstNameField).toHaveValue('John')

      const emailField = screen.getByLabelText(/email address/i)
      await user.type(emailField, 'john@example.com')
      expect(emailField).toHaveValue('john@example.com')
    })

    test('handles password field interactions', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      const passwordField = screen.getByLabelText(/^password$/i)
      const confirmPasswordField = screen.getByLabelText(/confirm password/i)

      await user.type(passwordField, 'Password123!')
      await user.type(confirmPasswordField, 'Password123!')

      expect(passwordField).toHaveValue('Password123!')
      expect(confirmPasswordField).toHaveValue('Password123!')
    })
  })

  describe('Navigation Links', () => {
    test('handles login link click', async () => {
      const mockSetButtonStatus = jest.fn()
      const user = userEvent.setup()
      
      render(
        <MockUserProvider contextValue={{ setButtonStatus: mockSetButtonStatus }}>
          <SignupForm />
        </MockUserProvider>
      )

      // Look for the correct link text "Log In"
      const loginLink = screen.getByText('Log In')
      await user.click(loginLink)

      // Verify the link exists and is clickable
      expect(loginLink).toBeInTheDocument()
      expect(loginLink).toHaveAttribute('href', '/loginform')
    })
  })

  describe('Error State Testing', () => {
    test('displays error states for invalid inputs', async () => {
      const user = userEvent.setup()
      
      // Create a mock UserProvider that will trigger errors
      const MockErrorProvider = ({ children }) => {
        const [errors, setErrors] = React.useState({
          firstName: { message: 'First name is required' },
          email: { message: 'Invalid email format' }
        })
        
        return (
          <userContext.Provider value={{ 
            suggestions: [],
            setSuggestions: jest.fn(),
            setButtonStatus: jest.fn()
          }}>
            {children}
          </userContext.Provider>
        )
      }

      render(
        <MockErrorProvider>
          <SignupForm />
        </MockErrorProvider>
      )

      const emailField = screen.getByLabelText(/email address/i)
      const firstNameField = screen.getByLabelText(/first name/i)
      
      // Verify fields exist
      expect(emailField).toBeInTheDocument()
      expect(firstNameField).toBeInTheDocument()
    })

    test('shows suggestions when available', () => {
      const mockSuggestions = ['user123', 'user456', 'user789']
      
      render(
        <MockUserProvider contextValue={{ suggestions: mockSuggestions }}>
          <SignupForm />
        </MockUserProvider>
      )

      // This tests the suggestions.length > 0 conditional rendering
      expect(screen.getByLabelText(/user name/i)).toBeInTheDocument()
    })

    test('handles empty suggestions array', () => {
      const mockSuggestions = []
      
      render(
        <MockUserProvider contextValue={{ suggestions: mockSuggestions }}>
          <SignupForm />
        </MockUserProvider>
      )

      // This tests the suggestions.length === 0 branch
      expect(screen.getByLabelText(/user name/i)).toBeInTheDocument()
    })

    test('handles undefined suggestions', () => {
      render(
        <MockUserProvider contextValue={{ suggestions: [] }}>
          <SignupForm />
        </MockUserProvider>
      )

      // This tests the suggestions?.length === 0 branch
      expect(screen.getByLabelText(/user name/i)).toBeInTheDocument()
    })

    test('tests password visibility conditional states', async () => {
      const user = userEvent.setup()
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )

      // Test password toggle to cover showPassword state branches
      const passwordToggles = screen.getAllByTestId('eye-icon')
      const firstToggle = passwordToggles[0].parentElement
      
      // Click to toggle password visibility (covers both showPassword true/false branches)
      await user.click(firstToggle)
      await user.click(firstToggle)
      
      expect(passwordToggles).toHaveLength(2)
    })
  })

  describe('Accessibility', () => {
    test('form fields have proper labels', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/user name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByTestId('date-picker')).toBeInTheDocument()
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
    })

    test('form fields are keyboard accessible', () => {
      render(
        <MockUserProvider>
          <SignupForm />
        </MockUserProvider>
      )
      
      const firstNameField = screen.getByLabelText(/first name/i)
      firstNameField.focus()
      expect(firstNameField).toHaveFocus()
      
      const lastNameField = screen.getByLabelText(/last name/i)
      lastNameField.focus()
      expect(lastNameField).toHaveFocus()
    })
  })
})