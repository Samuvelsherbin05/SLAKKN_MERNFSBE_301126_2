
import { useState } from "react";

const App = () => {

  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userAge: ""
  });

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <h1>User Details Form</h1>

      <input
        type="text"
        name="userName"
        placeholder="Enter Name"
        value={userData.userName}
        onChange={handleChange}
      />

      <input
        type="email"
        name="userEmail"
        placeholder="Enter Email"
        value={userData.userEmail}
        onChange={handleChange}
      />

      <input
        type="text"
        name="userAge"
        placeholder="Enter Age"
        value={userData.userAge}
        onChange={handleChange}
      />

      <h3>Name: {userData.userName}</h3>
      <h3>Email: {userData.userEmail}</h3>
      <h3>Age: {userData.userAge}</h3>
    </>
  );
};

export default App;
