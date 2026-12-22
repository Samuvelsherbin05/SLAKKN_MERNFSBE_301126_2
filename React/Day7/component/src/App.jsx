
import { useState } from "react"

const App = () => {

  const [fruits, setFruits] = useState(["Apple", "Mango"])
  const [fruit, setFruit] = useState("")

  const handleAdd = () => {
    if (fruit.trim() !== "") {
      setFruits([...fruits, fruit])
      setFruit("")
    }
  }

  return (
    <>
      <h1>Fruit Management</h1>

      <input
        type="text"
        placeholder="Enter fruit name"
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {fruits.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  )
}

export default App
