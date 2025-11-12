import React from 'react'
import Headers from './components/Headers'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import SignUp from './pages/SignUp'

function App() {
  return (
    <BrowserRouter>
    <div className='  h-screen w-full'>
        <Headers />
        <main className='mt-25'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='signup' element={<SignUp />} />
            
          </Routes>
        </main>
      <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App