
import { useState } from "react"

const App = () => {

  const [users, setUsers] = useState([
    { id: 1, name: "mahesh", age: 22 },
    { id: 2, name: "deepak", age: 24 },
    { id: 3, name: "lokesh", age: 21 }
  ])

  const [editId, setEditId] = useState(null)
  const [editedUser, setEditedUser] = useState({})

  const handleEdit = (index) => {
    setEditId(index)
    setEditedUser({ ...users[index] })
  }

  const handleSave = () => {
    const copy = [...users]
    copy[editId] = { ...editedUser }

    setUsers(copy)
    setEditId(null)
    setEditedUser({})
  }

  const handleCancel = () => {
    setEditId(null)
    setEditedUser({})
  }

  const handleDelete = (index) => {
    const copy = users.filter((_, i) => i !== index)
    setUsers(copy)
  }

  return (
    <>
      <h1>User Management</h1>

      {users.map((user, index) => (
        <div key={user.id}>

          {editId === index ? (
            <>
              <input
                value={editedUser.name}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    name: e.target.value
                  })
                }
              />

              <input
                type="number"
                value={editedUser.age}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    age: e.target.value
                  })
                }
              />

              <button onClick={handleSave}>Save</button>
              <button onClick={handleCancel}>Cancel</button>
            </>
          ) : (
            <>
              <h3>Name: {user.name}</h3>
              <p>Age: {user.age}</p>

              <button onClick={() => handleEdit(index)}>
                Edit
              </button>

              <button onClick={() => handleDelete(index)}>
                Delete
              </button>
            </>
          )}

        </div>
      ))}
    </>
  )
}

export default App
