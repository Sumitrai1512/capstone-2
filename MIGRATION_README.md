# Capstone Next.js Application

## 🚀 Migration Complete: React + Context API + npm → Next.js + Redux + Yarn Berry

This project has been successfully migrated from:
- **React.js with Vite** → **Next.js 14**
- **Context API** → **Redux Toolkit with Redux Persist**
- **npm** → **Yarn Berry (v4.10.3)**
- **JavaScript** → **TypeScript**
- **React Router** → **Next.js Router**

## 📋 Features Preserved

All original features have been maintained during migration:

### 🔐 Authentication System
- **Login Form** with email/password validation
- **Signup Form** with comprehensive validation including:
  - First Name, Last Name, User ID, Email
  - Date of Birth picker with future date validation
  - Password strength validation
  - Confirm password matching
  - Username suggestions when already exists
- **Remember Me** functionality
- **Token-based authentication** (Access & Refresh tokens)
- **Protected Routes** for authenticated users
- **Auto-logout on inactivity** (idle timeout)
- **Token refresh** mechanism

### 🎨 UI/UX Features
- **Responsive design** with Tailwind CSS
- **Gradient backgrounds** and glassmorphism effects
- **Custom animations** (fade-in, slide-down, pop effects)
- **Password visibility toggle** with eye icons
- **Interactive date picker** with custom styling
- **Toast notifications** for user feedback
- **Loading states** and error handling

### 🏗️ Architecture
- **Redux store** with separate slices for auth and UI state
- **TypeScript** throughout the entire codebase
- **Form validation** using React Hook Form + Zod schemas
- **API layer** with proper error handling
- **Custom hooks** for idle logout functionality
- **Persistent state** with Redux Persist

## 📁 Project Structure

```
├── pages/                      # Next.js pages
│   ├── _app.tsx               # App wrapper with Redux Provider
│   ├── _document.tsx          # HTML document structure
│   ├── index.tsx              # Home page (team information)
│   ├── loginform.tsx          # Login page
│   ├── signup.tsx             # Signup page
│   └── work.tsx               # Protected dashboard page
├── src/
│   ├── api/                   # API layer
│   │   ├── loginAuth.ts       # Login API calls
│   │   ├── signupAuth.ts      # Signup API calls
│   │   └── userLogout.ts      # Logout API calls
│   ├── components/            # Reusable components
│   │   ├── common/
│   │   │   ├── Button.tsx     # Custom button component
│   │   │   ├── ImageLogo.tsx  # Logo component
│   │   │   └── UserDetails.tsx # User profile display
│   │   ├── layout/
│   │   │   └── NavBar.tsx     # Navigation bar
│   │   └── ProtectedRoute.tsx # Route protection wrapper
│   ├── hooks/
│   │   └── useIdleLogout.ts   # Auto-logout hook
│   ├── store/                 # Redux store
│   │   ├── index.ts           # Store configuration
│   │   ├── authSlice.ts       # Authentication state
│   │   ├── uiSlice.ts         # UI state management
│   │   └── hooks.ts           # Typed Redux hooks
│   ├── styles/
│   │   └── globals.css        # Global styles
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   ├── utils/
│   │   └── tokenServices.ts   # Token management utilities
│   └── validations/           # Form validation schemas
│       ├── loginSchema.ts     # Login form validation
│       └── signupSchema.ts    # Signup form validation
├── public/                    # Static assets
├── .yarnrc.yml               # Yarn Berry configuration
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- Yarn Berry (automatically configured)

### Install Dependencies
```bash
yarn install
```

### Development Server
```bash
yarn dev
```
Visit: `http://localhost:3000`

### Build for Production
```bash
yarn build
yarn start
```

### Run Tests
```bash
yarn test
yarn test:watch
yarn test:coverage
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### Yarn Berry Configuration
The project uses Yarn Berry with `nodeLinker: node-modules` for compatibility.

## 🎯 Key Migration Changes

### 1. State Management: Context API → Redux Toolkit
- **Before**: `UserProvider` with React Context
- **After**: Redux store with `authSlice` and `uiSlice`
- **Benefits**: Better DevTools, middleware support, predictable state updates

### 2. Routing: React Router → Next.js Router
- **Before**: `<BrowserRouter>` with `<Routes>`
- **After**: File-based routing with `pages/` directory
- **Benefits**: Built-in optimizations, SSR/SSG capabilities

### 3. Package Manager: npm → Yarn Berry
- **Before**: npm with package-lock.json
- **After**: Yarn Berry v4.10.3 with yarn.lock
- **Benefits**: Faster installs, better workspace support, modern tooling

### 4. TypeScript Integration
- **All components** converted to TypeScript
- **Type-safe Redux** with typed hooks
- **Form validation** with Zod schemas
- **API calls** with proper typing

## 🔒 Authentication Flow

1. **Login**: User submits email/password → API call → JWT tokens stored → Redux state updated
2. **Protected Routes**: Routes check authentication state → Redirect if unauthorized
3. **Token Refresh**: Background refresh before expiry
4. **Idle Logout**: Auto-logout after inactivity period
5. **Manual Logout**: Clear tokens and reset state

## 🎨 Styling Approach

- **Tailwind CSS** for utility-first styling
- **Custom CSS animations** for enhanced UX
- **Gradient backgrounds** and glassmorphism effects
- **Responsive design** with mobile-first approach
- **Dark/light theme ready** structure

## 🧪 Testing Strategy

- **Jest** for unit testing
- **React Testing Library** for component testing
- **TypeScript** for compile-time error catching
- **ESLint** for code quality
- Coverage reports available

## 🚀 Performance Optimizations

- **Next.js automatic optimizations** (code splitting, image optimization)
- **Redux Persist** for state persistence
- **Lazy loading** for components
- **Bundle analysis** with Next.js built-in tools

## 📚 Key Technologies

- **Next.js 14** - React framework with SSR/SSG
- **Redux Toolkit** - Modern Redux with less boilerplate
- **TypeScript 5** - Type safety and better DX
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Hook Form 7** - Performant form handling
- **Zod** - Schema validation
- **Yarn Berry** - Modern package manager
- **Axios** - HTTP client

## 🔗 API Integration

The application integrates with a backend API for:
- User authentication (`/api/auth/login`, `/api/auth/logout`)
- User registration (`/api/signup`)
- Token refresh (`/api/auth/refresh`)
- User profile (`/api/auth/user`)

## 🎉 Migration Success

✅ **All features preserved**  
✅ **TypeScript throughout**  
✅ **Modern tooling stack**  
✅ **Performance optimized**  
✅ **Production ready**  

The migration is complete and the application is ready for development and deployment!
