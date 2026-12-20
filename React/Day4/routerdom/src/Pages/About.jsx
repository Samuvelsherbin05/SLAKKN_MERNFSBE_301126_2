import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate=useNavigate()
  return (
   <>
   <h1>About</h1>
   
   
     <button onClick={()=>{navigate('/contect')}}>Next</button>

    <button onClick={()=>{navigate(-1)}}>Back</button>
   </>
  )
}

export default About
