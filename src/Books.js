import React, { useEffect, useState } from "react";
import { getBooks } from "./api";

function Books({ token }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await getBooks(token);
        setBooks(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBooks();
  }, [token]); // FIXED

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Books List</h2>

      {books.map((book, index) => (
        <div key={index}>
          {JSON.stringify(book)}
        </div>
      ))}
    </div>
  );
}

export default Books;