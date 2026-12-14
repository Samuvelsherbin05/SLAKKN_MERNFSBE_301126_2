import { Link } from "react-router-dom"
import logo from "../assets/image/1.jpg"

const Navbar = () => {
  return (
    <>
   
     <div className="font-bold bg-red-600 text-white p-5 flex justify-between "> 
        <img src={logo} className="size-15 rounded-4xl" alt="logo" />
      <nav className="flex gap-5">
        <Link to="/">Home</Link>
            <Link to="/about">About</Link>
                <Link to="/contect">Contect</Link>
                    <Link to="/student">Student</Link>
      </nav>
    </div>
    
    </>
  )
}

export default Navbar
