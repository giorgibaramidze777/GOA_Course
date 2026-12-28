import { useParams, Link } from "react-router-dom"

function Book({ books }) {
  const { id } = useParams()
  const book = books.find((item) => item.id === Number(id))

  if (!book) {
    return <h2>Book not found</h2>
  }

  return (
    <div>
      <h1>{book.title}</h1>
      <p>author: {book.author}</p>
      <p>pages: {book.pages}</p>
      <Link to="/">Back</Link>
    </div>
  )
}

export default Book