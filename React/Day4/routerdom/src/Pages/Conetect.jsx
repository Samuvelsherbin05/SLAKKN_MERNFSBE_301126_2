import { useNavigate } from "react-router-dom"

const Conetect = () => {
    
    const navigate = useNavigate()

  return (
  <>
  <h1>Contect</h1>
  <button onClick={() =>{navigate(1)}}>Next</button>

    <button onClick={() =>{navigate(-1)}}>Back</button>
  
  </>
  )
}

export default Conetect
