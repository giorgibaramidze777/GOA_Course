import { Link } from "react-router-dom"

function Home({ books }) {
  return (
    <div>
      <h1>books</h1>
      <ul>
        {books.map((book) => (
          <li>
            <Link to={`/book/${book.id}`}>{book.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home