let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear" },
  { id: 2, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" }
];

function displayBooks() {
  const bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  books.forEach((book) => {
    const div = document.createElement("div");
    div.className = "book";

    div.innerHTML = `
      <div>
        <strong>${book.title}</strong><br/>
        <small>Author: ${book.author}</small>
      </div>
      <div class="btns">
        <button class="update-btn" onclick="updateBook(${book.id})">Update</button>
        <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
      </div>
    `;

    bookList.appendChild(div);
  });
}

function addBook() {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();

  if (title === "" || author === "") {
    alert("Please enter both Title and Author!");
    return;
  }

  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };

  books.push(newBook);

  document.getElementById("title").value = "";
  document.getElementById("author").value = "";

  displayBooks();
}

function deleteBook(id) {
  books = books.filter((book) => book.id !== id);
  displayBooks();
}

function updateBook(id) {
  const book = books.find((b) => b.id === id);

  const newTitle = prompt("Enter new Title:", book.title);
  const newAuthor = prompt("Enter new Author:", book.author);

  if (newTitle && newAuthor) {
    book.title = newTitle.trim();
    book.author = newAuthor.trim();
    displayBooks();
  } else {
    alert("Update cancelled or empty input!");
  }
}

displayBooks();