
import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Conetect from './Pages/Conetect'

const App = () => {
  return (
   <>
   <Routes>
    <Route path='/'element={<Home/>}/>
       <Route path='/about'element={<About/>}/>
          <Route path='/contect'element={<Conetect/>}/>
    </Routes>

   
   
   
   </>
  )
}

export default App