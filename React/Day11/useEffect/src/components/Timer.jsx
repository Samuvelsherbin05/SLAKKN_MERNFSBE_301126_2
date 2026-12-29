import { useRef } from "react"
import { useEffect, useState } from "react"


const Timer = () => {

    const [timer,setTimer]=useState(0)
   

    useEffect(()=>{
        const timerid=setInterval(()=>{
            setTimer((prev)=>prev+1)
           
      },1000)
        return(()=>{
            clearInterval(timerid)
        })
        
    },[])
  

  return (
    <>
    <h1>Task3</h1>
    <h3>{timer}</h3>
 
    
    </>
  )
}

export default Timer