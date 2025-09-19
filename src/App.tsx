import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import bg_1 from "./assets/bg_1.jpg"
import LoginPage from './components/LoginPage'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div className='p-3
   h-screen
   w-screen
md:flex
md:items-center
md:gap-4
   '
   
   >
   <div className='flex-[0.5] md:flex-[1]'>
   <img className=' object-contain' src={bg_1} />
   </div>
   <div className='flex-[1] md:flex md:justify-center'>
   <LoginPage/>

   </div>
  </div>
  )
}

export default App
