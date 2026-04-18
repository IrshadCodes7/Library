document.addEventListener('DOMContentLoaded',()=>{
    //Grab items
    const addBtn = document.getElementById('addBtn');
    const submitBtn = document.getElementById('submitBtn');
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




})