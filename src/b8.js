class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id;
    name;
    contact;
    lendedBooks;
    status;
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books;
    member;
    constructor() {
        this.books = [];
        this.member = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach(book => {
            console.log(`id:${book.id}, title:${book.title},author:${book.author},stock:${book.stock},status:${book.status}`);
        });
    }
}
let library = new Library();
let book1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn A", 3, "available");
let book2 = new Book(2, "Lập trình C", "Nguyễn Văn B", 6, "available");
library.addBook(book1);
library.addBook(book2);
library.showBooks();
export {};
//# sourceMappingURL=b8.js.map