import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import LoginPage from './components/LoginPage.tsx'
import SignUpPage from './components/SignUpPage.tsx'

const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
     children:[
      {
        path:"/",
        element:<LoginPage/>
      },
      {
        path:"/sign-up",
        element:<SignUpPage/>
      }
    ]
  },

])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
