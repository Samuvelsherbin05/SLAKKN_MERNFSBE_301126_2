import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Contect from "./Pages/Contect"
import Student from "./Pages/Student"
import Navbar from "./Components/Navbar"



const App = () => {
  return (
  <>
  <Navbar/> 
    <Routes>
    <Route path="/"element={<Home/>}/>
    <Route path="/about"element={<About/>}/>
      <Route path="/contect"element={<Contect/>}/>
        <Route path="/Student"element={<Student/>}/>
    </Routes>
   
  
  </>
  )
}

export default App
