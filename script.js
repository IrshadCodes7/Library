document.addEventListener('DOMContentLoaded',()=>{
    //Grab items
    const addBtn = document.getElementById('add_btn');
    const form = document.querySelector('form');
    const showForm = document.getElementById('show_form')
    //Stores books of the library
    let myLibrary = [];
    //Book constructor
    function Book(title,author,pages,gener){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.gener = gener;
    }

    // add Book to the library
    function addBook(book){
        myLibrary.push(book);
    }

    addBtn.addEventListener('click',(e)=>{
        showForm.showModal();
    })

    form.addEventListener('submit',(e)=>{
        e.preventDefault(); //prevents page reload
        //Grab each user input
        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const pages = document.getElementById('pages').value.trim();
        const gener = document.getElementById('genre').value.trim();

        //create new book for the given user input
        const book = new Book(title,author,pages,gener);
        //new book added to the myLibrary
        addBook(book);
        // console.log(myLibrary);
        //Reset form Close dialog
        form.reset();
        showForm.close();
    })
})