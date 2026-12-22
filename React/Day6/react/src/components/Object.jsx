
import { useState } from "react";

const App = () => {

  const [user, setUser] = useState({
    name: "Bala",
    age: 22,
    city: "Chennai"
  });

  
  const addEmail = () => {
    setUser({
      ...user,
      email: "samuvel@gmail.com"
    });
  };


  const updateName = () => {
    setUser({
      ...user,
      name: "Arun"
    });
  };


  const updateAge = () => {
    setUser({
      ...user,
      age: 25
    });
  };


  const deleteCity = () => {
    const { city, ...remaining } = user;

    setUser(remaining);
  };


  const updateMultiple = () => {
    setUser({
      ...user,
      name: "Kumar",
      age: 30
    });
  };

  return (
    <>
    <h1>Task2</h1>

      <h3>User Profile Management</h3>

      <button onClick={addEmail}>
        Add Email
      </button>

      <button onClick={updateName}>
        Update Name
      </button>

      <button onClick={updateAge}>
        Update Age
      </button>

      <button onClick={deleteCity}>
        Delete City
      </button>

      <button onClick={updateMultiple}>
        Update Multiple
      </button>

      <h2>Updated User Details</h2>

      <pre>
        {JSON.stringify(user, null, 2)}
      </pre>

    </>
  );
};

export default App;
