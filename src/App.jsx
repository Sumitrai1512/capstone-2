
import AppRoutes from './routes/AppRoutes'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import UserDetails from './components/common/UserDetails'
function App() {


  return (
    <>
      <AppRoutes />
      <ToastContainer 
        position="top-right"
        autoClose={3000}   // closes after 3s
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  )
}

export default App
