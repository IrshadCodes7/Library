document.addEventListener('DOMContentLoaded', () => {
    //Grab items
    const addBtn = document.getElementById('add_btn');
    const form = document.querySelector('form');
    const showForm = document.getElementById('show_form');
    const bookContainer = document.getElementById('books_container');

    const title = document.getElementById('title');
    const author = document.getElementById('author');
    const pages = document.getElementById('pages');
    const gener = document.getElementById('genre');
    //Stores books of the library
    let myLibrary = JSON.parse(localStorage.getItem('library')) || [];
    renderBooks();
    //Book constructor
    function Book(title, author, pages, gener, id) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.gener = gener;
        this.id = id;
    }

    // add Book to the library
    function addBook(book) {
        myLibrary.push(book);
    }

    addBtn.addEventListener('click', (e) => {
        showForm.showModal();
    })


    function renderBooks() {
        //Empty book container
        bookContainer.innerHTML = "";
        //display each book
        myLibrary.forEach(book => {
            const li = document.createElement('li');
            li.innerHTML = `<h2>${book.title}</h2>
                                <h4>by-${book.author}</h3>
                                <p>pages - ${book.pages} genre - ${book.gener}</p>`;
            //Append li to the book container
            bookContainer.appendChild(li);
            //Create button to remove a book from library
            const removeBtn = document.createElement('button');
            //Add id removeBtn to add css
            removeBtn.id = 'remove_btn';
            removeBtn.textContent = "Remove"
            //Append removeBtn to the li
            li.appendChild(removeBtn);
            //Trigger Event listner if remove book is invoked
            removeBtn.addEventListener('click', () => removeBook(book.id));

            //Add books to the local storage
            localStorage.setItem('library', JSON.stringify(myLibrary));
        });
    }

    function removeBook(id) {
        //filter out book to be removed
        myLibrary = myLibrary.filter(book => book.id != id);
        renderBooks();
    }

    //Form validation
    //Title
    title.addEventListener("input", e => {
        if (title.validity.valid) {
            //if valid
            titleError.textContent = "";
        } else {
            showTitleError();
        }
    });


    const titleError = form.querySelector("#title + span.error");
    function showTitleError() {
        if (title.validity.valueMissing) {
            //If empty
            titleError.textContent = "You need to enter book title";
        } else if (title.validity.tooShort) {
            titleError.textContent = "Book title is too short!";
        }
    }
    //Author
    const authorError = form.querySelector("#author + span.error");
    author.addEventListener('input', e => {
        if (author.validity.valid) {
            authorError.textContent = "";
        } else {
            showAuthorError();
        }
    })

    function showAuthorError() {
        const regex = /^[A-Za-z'\s-]+$/
        if (author.validity.valueMissing) {
            authorError.textContent = "You need to enter author name";
        }
        else if (!regex.test(author.value)) {
            authorError.textContent = "Only letters and spaces allowed";
        } else if (author.validity.tooShort) {
            authorError.textContent = "Author name is too short";
        }
    }

    //Pages
    const pagesError = form.querySelector("#pages + span.error");
    pages.addEventListener('input', e => {
        if (pages.validity.valid) {
            pagesError.textContent = "";
        } else {
            showPagesError();
        }
    })

    function showPagesError() {
        const regex = /^[0-9]+$/;
        if (pages.validity.rangeUnderflow) {
            pagesError.textContent = "Nmber of pages must be atleat 1"
        }
        else if (!regex.test(pages.value)) {
            pagesError.textContent = "Must be valid number"
        }
        else if (pages.validity.valueMissing) {
            pagesError.textContent = "You have to enter number of pages";
        }

    }

    form.addEventListener('submit', (e) => {
        //if the title field is invalid
        if (!title.validity.valid) {
            //diplay error
            showTitleError();
            e.preventDefault();
            return;
        }
        //if the author field is invalid
        if (!author.validity.valid) {
            showAuthorError();
            e.preventDefault();
            return;
        }
        if (!pages.validity.valid) {
            showPagesError();
            e.preventDefault();
            return;
        }
        //Grab each user input
        const titleInput = title.value.trim();
        const authorInput = author.value.trim();
        const pagesInput = pages.value.trim();
        const generInput = genre.value.trim();
        //
        const id = crypto.randomUUID();
        //create new book for the given user input
        const book = new Book(titleInput, authorInput, pagesInput, generInput, id);
        //new book added to the myLibrary
        addBook(book);
        //Reset form Close dialog
        form.reset();
        showForm.close();
        renderBooks();
    })
})