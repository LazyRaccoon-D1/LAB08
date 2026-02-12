async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  // TODO 14: render books into #book-list
const res = await fetch("/books");
const books = await res.json();
const el = document.getElementById("book-list");
el.innerHTML = books.map(b => `
<div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #ccc;">
  <span>${b.bookNo}. ${b.bookName}</span>
  <button onclick="deleteBook(${b.bookNo})" style="background-color: #ff4444; color: white; border: none; padding: 5px 10px; cursor: pointer;">Delete</button>
</div>
`).join("");
}

async function deleteBook(bookNo) {
  if (confirm("Are you sure you want to delete this book?")) {
    try {
      const res = await fetch("/books/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ bookNo })
      });

      if (res.ok) {
        loadBooks();
      } else {
        alert("Error deleting book");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting book");
    }
  }
}

window.addEventListener("DOMContentLoaded", loadBooks);
