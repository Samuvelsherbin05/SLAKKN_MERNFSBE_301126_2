
import { useState } from "react";

const Fruitmanagent = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [newFruit, setNewFruit] = useState("");

  const addFruit = () => {
    if (newFruit.trim() === "") {
      alert("Enter fruit name");
      return;
    }

    setFruits([...fruits, newFruit]);
    setNewFruit("");
  };

  const updateFruit = (index) => {
    if (newFruit.trim() === "") {
  
      return;
      
    }

    const updated = fruits.map((fruit, i) =>
      i === index ? newFruit : fruit
    
    );

    setFruits(updated);
    setNewFruit("");
  };

  const deleteFruit = (index) => {
    const updated = fruits.filter(
      (fruit, i) => i !== index
    );

    setFruits(updated);
  };

  return (
    <>

      <h1>Fruit Management</h1>

      <input
        type="text"
        placeholder="Enter fruit name"
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
      />

      <button onClick={addFruit}>Add</button>

      <h2>Total Fruits: {fruits.length}</h2>

      {fruits.map((fruit, index) => (
        <div key={index}>

          <h3>{fruit}</h3>

          <button onClick={() => updateFruit(index)}>
            Update
          </button>

          <button onClick={() => deleteFruit(index)}>
            Delete
          </button>

        </div>
      ))}

    </>
  );
};



export default Fruitmanagent;




