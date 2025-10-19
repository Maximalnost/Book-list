const bookForm = document.querySelector('#book-form');
const bookList = document.querySelector('#book-list');
const title = document.querySelector('#title');
const author = document.querySelector('#author');
const isbn = document.querySelector('#isbn');

window.addEventListener('DOMContentLoaded', function() {
    const ui = new UI();
    const ls = new LS();
    const books = ls.getBooksFromLS();
    for (const book of books) {
        ui.addBookToList(book);
    }
})

bookForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const titleValue = title.value;
    const authorValue = author.value;
    const isbnValue = isbn.value;
    const ui = new UI();
    const ls = new LS();
    if (!titleValue || !authorValue || !isbnValue) {
        ui.showMessage('Check fields values', 'danger');
    } else {
        ui.showMessage('The book was added to the list!', 'success');
        const book = new Book(titleValue, authorValue, isbnValue);
        ui.addBookToList(book);
        ui.clearFields();
        ls.addBookToLS(book);
    }
})

bookList.addEventListener('click', function (e) {
    if (e.target.matches('.del')) {
        const ui = new UI();
        const ls = new LS();
        const isbn = e.target.parentElement.previousElementSibling.textContent;
        ls.deleteBooksFromLS(isbn)
        ui.deleteBookFromList(e.target.closest('tr'))
    }
})

class Book {
    constructor (title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
}

class LS {
    addBookToLS(book) {
        let books = this.getBooksFromLS();
        books.push(book);
        localStorage.setItem('books', JSON.stringify(books));
    }

    getBooksFromLS() {
        const books = JSON.parse(localStorage.getItem('books')) || [];
        return books;
    }

    deleteBooksFromLS(isbn) {
        let books = this.getBooksFromLS();
        books.forEach((book, ind) => {
            if(book.isbn == isbn) {
                books.splice(ind, 1);
            }
        });
        this.setItemToLS(books);
    }

    setItemToLS(books) {
        localStorage.setItem('books', JSON.stringify(books));
    }
}

class UI {
    addBookToList(book) {
        bookList.insertAdjacentHTML('beforeend',
            `
            <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td><button type = 'button' class='btn btn-outline-danger del'>X</button></td>
            </tr>
            `
         )
    }

    clearFields() {
        title.value = '';
        author.value = '';
        isbn.value = '';
    }

   deleteBookFromList (book) {
        book.remove();
   }

    showMessage (mes, color) {
        bookForm.insertAdjacentHTML('beforebegin',
            `<div class="alert alert-${color}" role="alert">
            ${mes}
            </div>`);

            setTimeout (() => {
                document.querySelector('.alert').remove();
            }, 2000);
        }
}