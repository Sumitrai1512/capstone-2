import '@testing-library/jest-dom'

// Mock react-router-dom (simplified)
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
  useLocation: () => ({ pathname: '/' }),
  Link: ({ children, to, ...props }) => <a href={to} {...props}>{children}</a>,
  BrowserRouter: ({ children }) => <div data-testid="browser-router">{children}</div>,
  Navigate: () => null
}))

// Mock react-datepicker
jest.mock('react-datepicker', () => {
  const React = require('react')
  return function MockDatePicker({ onChange, selected, ...props }) {
    return React.createElement('input', {
      type: 'date',
      'data-testid': 'date-picker',
      value: selected ? selected.toISOString().split('T')[0] : '',
      onChange: (e) => onChange && onChange(new Date(e.target.value)),
      ...props
    })
  }
})

// Mock react-icons
jest.mock('react-icons/fa', () => ({
  FaEye: () => <span data-testid="eye-icon">👁</span>,
  FaEyeSlash: () => <span data-testid="eye-slash-icon">👁‍🗨</span>
}))

// Mock CSS imports
global.CSS = { supports: () => false }

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}