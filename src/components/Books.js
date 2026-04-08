import { useEffect, useState } from "react";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Books List</h2>

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        books.map(book => (
          <p key={book.id}>{book.name}</p>
        ))
      )}
    </div>
  );
}

export default Books;