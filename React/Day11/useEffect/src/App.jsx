import { useEffect, useState } from "react"
import Counter from "./components/Counter"
import Timer from "./components/Timer"
import Function from "./components/Function"


const App = () => {
  const [count,SetCount]=useState(0)

  const handleclick =()=>{
    SetCount(count+1)
  }
  useEffect(()=>{
    console.log("count value:",count);
    
   
  },[count])
  return (
  <>
   <h1>{count}</h1>
   <button onClick={handleclick}>Increment</button>
   <Counter/>
   <Timer/>
   <Function/>
  </>
  )
}


export default App