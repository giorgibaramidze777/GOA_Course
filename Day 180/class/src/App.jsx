import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Routes, Route } from "react-router-dom"
import User from './components/User'
import Product from './components/Product'
import City from './components/City'
import Student from './components/Student'

function App() {
  const [count, setCount] = useState(0)

  const { user } = useParams()

  console.log(user)

  const { product } = useParams()

  console.log(product)

  const { city } = useParams()

  console.log(city)

  const { studentId } = useParams()
  const { studentName } = useParams()

  return (
    <>
      {/* 1. User Profile
შექმენი /user/:name route.
- URL-იდან name წამოიღე useParams()-ით.
- ეკრანზე გამოიტანე: Hello, [name]!
მაგალითად: /user/Alex → Hello, Alex!

2. Product Details
შექმენი /product/:id route.
- id წამოიღე useParams()-ით.
- გამოიტანე: Product ID: [id]
მაგალითად: /product/15 → Product ID: 15

3. City Information
შექმენი /city/:cityName route.
- cityName წამოიღე useParams()-ით.
- გამოიტანე ქალაქის სახელი.
- დაამატე პატარა ტექსტი: Welcome to [cityName]
მაგალითად: /city/Tbilisi

5. Student Profile
შექმენი /student/:studentId/:studentName route.
- ორივე პარამეტრი წამოიღე useParams()-ით.
- გამოიტანე სტუდენტის ID და სახელი.
- დაამატე ღილაკი Show Info, რომელზე დაჭერისას კონსოლში გამოიტან ორივე მნიშვნელობას. */}

      <Routes>
        <Route path="/user/:user" element={<User />} />
      </Routes>

      <Routes>
        <Route path="/product/:id" element={<Product />} />
      </Routes>

      <Routes>
        <Route path="/city/:cityName" element={<City />} />
      </Routes>

      <Routes>
        <Route path="/student/:studentId/:studentName" element={<Student />} />
      </Routes>

    </>
  )
}

export default App