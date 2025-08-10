import "./App.css";
import Book from "./assets/Book";

function App() {
  const books = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "You Don’t Know JS", author: "Kyle Simpson" },
    { id: 3, title: "JavaScript: The Good Parts", author: "Douglas Crockford" },
  ];
  return (
    <div>
      <h1>📚 Sách Yêu Thích</h1>
      {books.map((book) => (
        <Book key={book.id} title={book.title} author={book.author} />
      ))}
    </div>
  );
}

export default App;
