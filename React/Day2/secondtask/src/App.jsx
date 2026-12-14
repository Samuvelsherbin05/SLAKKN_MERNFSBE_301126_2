
import Card from "./Components/Card";

function App() {
  return (
    <>
    <h1 className="font-bold text-2xl ml-5 mt-5">Task1</h1>
      <Card title="Student Details">
        <p>Student Name: Arun</p>
        <p>Course: React</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>
     
    </>
  );
}

export default App;
