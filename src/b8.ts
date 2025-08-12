class Book{
    id:number;
    title:string;
    author:string;
    stock:number;
    status:string;
    constructor(id:number, title:string,author:string,stock:number,status:string){
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id:number;
    name:string;
    contact:string;
    lendedBooks: LendedBook[];
    status:string;
    constructor(id:number,name:string,contact:string,status:string){
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = status;
    }
}
class LendedBook{
    memberId:number;
    bookId:number;
    dueDate:string;
    constructor( memberId:number,bookId:number,dueDate:string){
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library{
    books: Book[];
    member: Member[];
    constructor(){
        this.books = [];
        this.member = [];
    }
    addBook(book:Book):void{
        this.books.push(book);
    }
    showBooks():void{
        this.books.forEach(book => {
            console.log(`id:${book.id}, title:${book.title},author:${book.author},stock:${book.stock},status:${book.status}`);
        });
    }
}

let library = new Library();

let book1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn A", 3, "available");
let book2 = new Book(2, "Lập trình C", "Nguyễn Văn B", 6, "available")

library.addBook(book1);
library.addBook(book2);

library.showBooks();
