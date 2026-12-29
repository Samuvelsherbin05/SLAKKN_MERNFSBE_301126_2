import { useEffect, useState } from "react"


const Function = () => {
    const [count,setCount]=useState(0)

    useEffect(()=>{
        const time =setTimeout(()=>{
            console.log("3 seconds");
        },3000)
            
            
         return(()=>{
           clearTimeout(time)
         })
        
    },[])
  return (
   <>
   <h1>Task4</h1>
<h3>{count}</h3>

   
   </>

  )
}

export default Function