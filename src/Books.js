import React, { useEffect, useState } from "react";
import { getBooks } from "./api";

function Books({ token }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await getBooks(token);
      setBooks(res.data);
    } catch (err) {
      console.log("Error fetching books");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Books List</h2>

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        books.map((book, index) => (
          <div key={index} style={{ margin: "10px" }}>
            {JSON.stringify(book)}
          </div>
        ))
      )}
    </div>
  );
}

export default Books;