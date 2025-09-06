<<<<<<< HEAD
# React Authentication Frontend

A modern, responsive React application with comprehensive user authentication, form validation, and session management. Built with cutting-edge technologies and best practices for a scalable, maintainable codebase.

## 🚀 Features

### 🔐 Authentication System
- **User Registration** - Complete signup form with validation
- **User Login** - Secure authentication with JWT tokens
- **Session Management** - Access and refresh token handling
- **Protected Routes** - Route guards for authenticated content
- **Idle Logout** - Automatic logout after inactivity
- **Remember Me** - Persistent sessions with localStorage

### 📱 User Experience
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Real-time Validation** - Instant feedback with Zod schemas
- **Interactive UI** - Smooth animations and transitions
- **Toast Notifications** - User-friendly success/error messages
- **Password Visibility Toggle** - Enhanced password input UX
- **Date Picker Integration** - Intuitive date selection for DOB

### 🎨 Modern UI/UX
- **Glassmorphism Design** - Beautiful backdrop blur effects
- **Gradient Themes** - Eye-catching color schemes
- **Micro-interactions** - Engaging hover and focus states
- **Accessibility Ready** - ARIA attributes and semantic HTML
- **Cross-browser Compatible** - Works on all modern browsers

## 🛠️ Technology Stack

### Core Framework
- **React 19.1.1** - Latest React with modern hooks
- **Vite 7.1.2** - Lightning-fast build tool and dev server
- **React Router DOM 7.8.2** - Client-side routing

### UI & Styling
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **React Icons 5.5.0** - Beautiful icon library
- **React DatePicker 8.7.0** - Feature-rich date picker

### Form Management
- **React Hook Form 7.62.0** - Performant forms with minimal re-renders
- **Zod 4.1.5** - TypeScript-first schema validation
- **@hookform/resolvers 5.2.1** - Validation resolvers

### API & State Management
- **Axios 1.11.0** - Promise-based HTTP client
- **React Context** - Global state management
- **React Toastify 11.0.5** - Toast notifications

### Development Tools
- **ESLint 9.33.0** - Code linting and formatting
- **Vite React Plugin** - Hot module replacement
- **React DevTools** - Development debugging

## 📁 Project Structure

```
src/
├── api/                    # API service functions
│   ├── loginAuth.js       # Login authentication logic
│   ├── signupAuth.js      # User registration logic
│   └── userLogout.js      # Logout functionality
├── components/            # Reusable UI components
│   ├── common/           # Generic components
│   │   ├── Button.jsx    # Reusable button component
│   │   ├── ImageLogo.jsx # Logo component
│   │   └── UserDetails.jsx # User information display
│   ├── forms/            # Form components
│   │   ├── LoginForm.jsx # Login form with validation
│   │   └── SignupForm.jsx # Registration form
│   └── layout/           # Layout components
│       └── NavBar.jsx    # Navigation bar
├── context/              # React Context providers
│   └── UserProvider.jsx # Global user state management
├── hooks/                # Custom React hooks
│   └── useIdleLogout.js  # Idle timeout and token refresh
├── pages/                # Main application pages
│   ├── Dashboard.jsx     # Protected user dashboard
│   └── HomePage.jsx      # Landing page
├── routes/               # Routing configuration
│   ├── AppRoutes.jsx     # Main route definitions
│   └── ProtectedRoute.jsx # Route protection wrapper
├── utils/                # Utility functions
│   └── tokenServices.js  # Token management utilities
├── validations/          # Zod validation schemas
│   ├── loginSchema.js    # Login form validation
│   ├── profileSchema.js  # Profile validation
│   └── signupSchema.js   # Registration validation
├── App.jsx               # Main application component
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## 🚦 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hdfclife-insurance/training-icc-capstone-fe-team-core.git
   cd training-icc-capstone-fe-team-core
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build locally
- **`npm run lint`** - Run ESLint for code quality

## 🌐 API Configuration

The application is configured to work with a backend server running on `http://localhost:8080`. 

### API Endpoints
- **POST** `/api/auth/login` - User authentication
- **POST** `/api/signup` - User registration
- **POST** `/api/auth/logout` - User logout
- **POST** `/api/auth/refresh` - Token refresh
- **POST** `/api/auth/user` - Get user details

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:8080
```

## 🔐 Authentication Flow

### Login Process
1. User enters credentials in login form
2. Form validation with Zod schema
3. API call to backend authentication endpoint
4. JWT tokens stored in localStorage/sessionStorage
5. User details fetched and stored in context
6. Redirect to dashboard

### Session Management
- **Access Token** - Short-lived token for API requests
- **Refresh Token** - Long-lived token for renewing access
- **Auto-refresh** - Tokens refreshed every 10 minutes
- **Idle Logout** - User logged out after 5 seconds of inactivity (configurable)

### Protected Routes
Routes are protected using a `ProtectedRoute` wrapper that checks for valid authentication tokens.

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Mobile** (< 640px) - Single column layout
- **Tablet** (640px - 1024px) - Adaptive layout
- **Desktop** (> 1024px) - Two-column forms and optimized spacing

## 🎨 UI Components

### Forms
- **Real-time validation** with error highlighting
- **Password visibility toggle** for better UX
- **Date picker** with year/month dropdowns
- **User suggestions** for taken usernames
- **Responsive grid layout**

### Navigation
- **Fixed header** with backdrop blur
- **Mobile-responsive** burger menu
- **Authentication state** aware
- **Smooth transitions**

### Dashboard
- **User profile display** with gradient cards
- **Welcome message** with animated text
- **Responsive grid layout**
- **Glassmorphism design**

## 🧪 Form Validation

Using Zod for type-safe validation:

### Signup Validation
- **Name fields** - Letters only, minimum 2 characters
- **User ID** - Alphanumeric and underscores, minimum 3 characters
- **Email** - Valid email format
- **Password** - 8+ characters with uppercase, lowercase, number, and special character
- **Date of Birth** - DD-MM-YYYY format, no future dates
- **Confirm Password** - Must match password

### Login Validation
- **User ID** - Required field
- **Password** - Required field

## 🚀 Performance Optimizations

- **React.memo** for component memoization
- **useMemo** for expensive calculations
- **useCallback** for event handlers
- **Code splitting** with lazy loading
- **Minimal re-renders** with React Hook Form
- **Optimized bundle** with Vite

## 🔒 Security Features

- **JWT Token Management** - Secure token storage and rotation
- **Protected Routes** - Client-side route protection
- **Form Validation** - Both client and server-side validation
- **XSS Prevention** - Sanitized inputs
- **CSRF Protection** - Token-based requests

## 🐛 Error Handling

- **Global error boundaries** for React errors
- **API error handling** with user-friendly messages
- **Form validation errors** with field-specific feedback
- **Network error handling** for offline scenarios
- **Toast notifications** for user feedback

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Code Style
- Follow ESLint configuration
- Use meaningful component and variable names
- Add comments for complex logic
- Maintain consistent file structure

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

**HDFC Life Insurance - Frontend Team Core**
- Modern React development
- Authentication systems
- Responsive UI/UX design

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for utility-first styling
- **React Hook Form** for efficient form handling
- **Zod** for type-safe validation
- **Vite** for blazing-fast development

---

**Built with ❤️ using React + Vite**

For more detailed technical documentation, see [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md)
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> 49691c2 (CSS of login and signup form)
