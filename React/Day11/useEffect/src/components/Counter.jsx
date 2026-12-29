import { useEffect, useState } from "react"


const Counter = () => {
    const [time,setTime]=useState(0)

    const handleclick = ()=>{
        setTime(time+1)
    }
    useEffect(()=>{
        console.log("count value",time);
        
    })
  return (
    <>
    <h1>Task2</h1>
    <h3>{time}</h3>
    <button onClick={handleclick}>Increment</button>
    </>
  )
}

export default Counter