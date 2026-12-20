import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate()
  return (
    <>
    <h1>Home</h1>
      <button onClick={()=>{navigate('/about')}}>Next</button>

    <button onClick={()=>{navigate(-1)}}>Back</button></>
  )
}

export default Home