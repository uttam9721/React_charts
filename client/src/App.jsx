
import React from 'react'
import Register from './pages/Register';
import {Routes,Route} from 'react-router-dom'
import Hero from './pages/Hero';
import Login from './pages/Login';
const App = () => {
  return (
    <div>
      
      {/* <BrowserRouter> */}
      <Routes>
        <Route path='/hero' element={<Hero/>} />
        <Route path='/register' element={<Register />} />
        <Route path='/' element={<Login />} />
      </Routes>
      {/* </BrowserRouter> */}
    </div>
  )
}

export default App
