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
        console.log(e.target);
        console.log("Hello")
    })
})