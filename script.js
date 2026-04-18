document.addEventListener('DOMContentLoaded', () => {
    //Grab items
    const addBtn = document.getElementById('add_btn');
    const form = document.querySelector('form');
    const showForm = document.getElementById('show_form');
    const bookContainer = document.getElementById('books_container');
    //Stores books of the library
    let myLibrary = JSON.parse(localStorage.getItem('library')) || [];
    console.log(myLibrary);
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

    form.addEventListener('submit', (e) => {
        e.preventDefault(); //prevents page reload
        //Grab each user input
        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const pages = document.getElementById('pages').value.trim();
        const gener = document.getElementById('genre').value.trim();
        //
        const id = crypto.randomUUID();
        //create new book for the given user input
        const book = new Book(title, author, pages, gener, id);
        //new book added to the myLibrary
        addBook(book);
        console.log(myLibrary);
        //Reset form Close dialog
        form.reset();
        showForm.close();
        renderBooks();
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
})