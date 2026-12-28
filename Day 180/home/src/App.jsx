import { useState } from 'react'
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import Book from './components/book'
import Home from './components/home'

function App() {
  const [count, setCount] = useState(0)

  const books = [
    { id: 1, title: "Don Quixote", author: 'Miguel de Cervantes', pages: 998 },
    { id: 2, title: "Pride and Prejudice", author: 'Jane Austen', pages: 448 },
    { id: 3, title: "To Kill a Mockingbird", author: 'Harper Lee', pages: 388 },
    { id: 4, title: "War and Peace", author: 'Leo Tolstoy', pages: 999 },
    { id: 5, title: "The Great Gatsby", author: 'F. Scott Fitzgerald', pages: 208 }
  ]

  return (
    //     დავალება — Book Details
    // შექმენი React აპლიკაცია წიგნების დეტალების საჩვენებლად.
    // - შექმენი 5 წიგნის მასივი (id, title, author, pages).
    // - შექმენი Route /book/:id.
    // - useParams()-ით წამოიღე წიგნის id.
    // - find()-ით მოძებნე შესაბამისი წიგნი.
    // - გამოიტანე წიგნის სათაური, ავტორი და გვერდების რაოდენობა.
    // - თუ წიგნი ვერ მოიძებნა, გამოიტანე Book not found.
    // - მთავარ გვერდზე ყველა წიგნი გამოიტანე Link-ებით.
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home books={books} />} />
          <Route path="/book/:id" element={<Book books={books} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App