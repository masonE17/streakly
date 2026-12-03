import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Stats from './pages/Stats.jsx'
import Join from './pages/Join.jsx'
import ForgotPassword from "./pages/ForgotPassword.jsx"
import { createBrowserRouter, RouterProvider } from 'react-router'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/stats",
    element: <Stats />
  },
  {
    path: "/join",
    element: <Join />
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
