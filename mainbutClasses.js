class Book {
  static libraryArray = [];
  static nextId = 1;

  constructor(title, author, pages, id, checkbox) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = id;
    this.checkbox = checkbox;
  }

  addToLibrary() {
    Book.libraryArray.push(this);
  }

  // Accept DOM values as parameters (static helper)
  static addBookRequest(title, author, pages, checkbox) {
    const newBookId = Book.nextId++;
    const book = new Book(title, author, pages, newBookId, checkbox);
    book.addToLibrary();
  }
}

class DOMManager {
  constructor() {
    this.bookTitle = document.querySelector(".title");
    this.bookAuthor = document.querySelector(".author");
    this.bookPages = document.querySelector(".pages");
    this.checkbox = document.querySelector(".checkbox");
    this.form = document.querySelector("form");

    this.gridContainer = document.querySelector(".gridContainer");

    this.dialog = document.querySelector("dialog");
    this.addNewBook = document.querySelector(".addNewBook");
    this.closeDialog = document.querySelector(".closeDialog");
    this.addBookDialog = document.querySelector(".addBookDialog");

    this.html = document.querySelector("html");
  }

  createHTML(book) {
    const readStatus = book.checkbox ? "checked" : "";

    const bookDiv = document.createElement("div");
    bookDiv.innerHTML = `
      <article>
        <header><h1>${book.title}</h1></header>
        <p>by ${book.author}</p>
        <p><mark>${book.pages} pages</mark></p>
        <fieldset class="grid">
          <legend>Read status</legend>
          <label>
            <input type="checkbox" name="newBook" ${readStatus}/>
            I have read this book
          </label>
        </fieldset>
        <button class="remove-btn" data-id="${book.id}">remove</button>
      </article>
    `;
    this.gridContainer.appendChild(bookDiv);

    const removeBtn = bookDiv.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
      Book.libraryArray = Book.libraryArray.filter((b) => b.id !== book.id);
      this.display();
    });
  }

  display() {
    this.gridContainer.innerHTML = "";
    for (let i = 0; i < Book.libraryArray.length; i++) {
      this.createHTML(Book.libraryArray[i]);
    }
  }

  events() {
    this.addNewBook.addEventListener("click", () => {
      this.html.classList.add("modal-is-opening");
      this.dialog.showModal();
    });
    this.closeDialog.addEventListener("click", () => {
      this.dialog.close();
    });
    this.form.addEventListener("submit", (e) => {
      // 1. Check validity
      if (!this.form.checkValidity()) {
        e.preventDefault(); // stop submission
        this.form.reportValidity(); // show browser errors
        return;
      }

      // 2. If valid → proceed
      e.preventDefault(); // prevent page reload anyway

      this.dialog.close();

      Book.addBookRequest(
        this.bookTitle.value,
        this.bookAuthor.value,
        this.bookPages.value,
        this.checkbox.checked,
      );
      this.form.reset();
      this.display();
    });
    this.bookTitle.addEventListener("input", () => {
      if (this.bookTitle.validity.valueMissing) {
        this.bookTitle.setCustomValidity("The book title must be filled!");
      } else {
        this.bookTitle.setCustomValidity("");
      }
    });

    this.bookAuthor.addEventListener("input", () => {
      if (this.bookAuthor.validity.valueMissing) {
        this.bookAuthor.setCustomValidity("The author name must be filled!");
      } else {
        this.bookAuthor.setCustomValidity("");
      }
    });

    this.bookPages.addEventListener("input", () => {
      if (this.bookPages.validity.valueMissing) {
        this.bookPages.setCustomValidity("Pages are required!");
      } else {
        this.bookPages.setCustomValidity("");
      }
    });
  }
}

const dom = new DOMManager();
dom.events();
