import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom"

function App() {

  const users = [
  { id: 1, name: "Giorgi", age: 21 },
  { id: 2, name: "Nino", age: 19 },
  { id: 3, name: "Luka", age: 24 },
  { id: 4, name: "Mariam", age: 22 },
  { id: 5, name: "Saba", age: 20 }
]

function Home() {
  return (
    <div>
      <h2>Users</h2>
      {users.map((user) => (
        <div>
          <Link to={`user${user.id}`}>{user.name}</Link>
        </div>
      ))}
    </div>
  )
}

function UserDetails() {
  const { id } = useParams()
  const user = users.find((u) => u.id === Number(id))

  if (!user) {
    return <h2>User not found</h2>
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
    </div>
  )
}
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App