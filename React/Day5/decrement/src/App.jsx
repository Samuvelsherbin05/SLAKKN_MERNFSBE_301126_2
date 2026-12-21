import { useState } from "react"


const App = () => {
  const [count, setCount]=useState(0)

  const increment = () =>{
    setCount(count + 1)
  }
  const decrement = () =>{
    setCount(count - 1)
  }
  const reset = () =>{
    setCount(0)
  }
  return (
    <>
    <h1>Counter</h1>
    <h2>{count}</h2>

    <button onClick={increment}>incremet</button><br /><br />

    <button onClick={decrement}>decrement</button><br /><br />

   <button onClick={reset}>delete</button>
    </>
  )
}

export default App