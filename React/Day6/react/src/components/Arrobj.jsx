
import { useState } from "react";

const Arrobj = () => {

  const [students, setStudents] = useState([
    { id: 1, name: "Bala", marks: 80 },
    { id: 2, name: "Arun", marks: 65 },
    { id: 3, name: "Priya", marks: 90 }
  ]);

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

 
  const addStudent = () => {

    if (name.trim() === "" || marks === "") {
      alert("Please enter all details");
      return;
    }

    const mark = Number(marks);

    if (mark < 0 || mark > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      marks: mark
    };

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
  };

  
  const updateStudent = (id) => {

    if (name.trim() === "" || marks === "") {
      alert("Enter name and marks to update");
      return;
    }

    const mark = Number(marks);

    if (mark < 0 || mark > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    const updated = students.map((student) =>
      student.id === id
        ? { ...student, name: name, marks: mark }
        : student
    );

    setStudents(updated);

    setName("");
    setMarks("");
  };

 
  const deleteStudent = (id) => {

    const updated = students.filter(
      (student) => student.id !== id
    );

    setStudents(updated);
  };


  const increaseMarks = () => {

    const updated = students.map((student) => ({
      ...student,
      marks: Math.min(student.marks + 5, 100)
    }));

    setStudents(updated);
  };


  const topStudents = students.filter(
    (student) => student.marks > 75
  );

  return (
    <>
    <h1>Task3</h1>

      <h1>Student Management System</h1>

      <h2>Add / Update Student</h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button onClick={addStudent}>
        Add Student
      </button>

      <h2>Total Students: {students.length}</h2>

      <button onClick={increaseMarks}>
        Increase All Marks +5
      </button>

      <h2>All Students</h2>

      {students.map((student) => (

        <div key={student.id}>

          <h3>ID: {student.id}</h3>
          <h3>Name: {student.name}</h3>
          <h3>Marks: {student.marks}</h3>

          <button
            onClick={() => updateStudent(student.id)}
          >
            Update
          </button>

          <button
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>

        </div>

      ))}

      <h2>Students Scored Above 75</h2>

      {topStudents.map((student) => (

        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Marks: {student.marks}</p>
        </div>

      ))}

    </>
  );
};

export default  Arrobj 
;
