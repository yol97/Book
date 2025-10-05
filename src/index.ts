import { Person } from './person';
import { Librarian } from './librarian';
import { Student } from './student';

type BookStatus = "available" | "borrowed" | "reserved";
type UserRole = "student" | "teacher" | "librarian";

type Book = {
    readonly id: string;
    title: string;
    author: string;
    isbn: string;
    status: BookStatus;
    borrowedBy?: string;
};

type LibraryUser = {
    readonly id: string;
    name: string;
    email: string;
    role: UserRole;
    borrowedBooks: Array<string>;
}

// classe Person

// class Student

// class Librarian

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    findBookById(id: string): Book {
        const book = this.books.find(book => book.id === id);
        if (!book) { // false, 0, "", NaN, undefined, null
            throw new Error(`Book with id ${id} doesn't exist`);
        }
        return book;
    }

    borrowBook(bookId: string, userId: string): Book {
        const book = this.findBookById(bookId);
        if (book.status !== "available") {
            throw new Error(`Book with id ${bookId} is not available`);
        }

        book.status = "borrowed";
        book.borrowedBy = userId;

        return book;
    }

    getAvailableBooks(): Book[] {
        const books = this.books.filter(book => book.status === "available");
        if (books.length === 0) {
            throw new Error(`No books available`);
        }

        return books;
    }

    getBooks(): Book[] {
        return this.books;
    }


}


// Données de test
const books: Book[] = [
    {
        id: "1",
        title: "TypeScript Handbook",
        author: "Microsoft",
        isbn: "123-456-789",
        status: "available"
    },
    {
        id: "2",
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        isbn: "987-654-321",
        status: "borrowed",
        borrowedBy: "student1"
    }
];

const student = new Student("Alice Dupont", "alice@school.com", "STU001");
const librarian = new Librarian("Bob Martin", "bob@library.com", "EMP042");

// Résultats attendus
//const library = new Library();
// Ajouter les livres, tester les méthodes...

const library = new Library();
library.addBook(books[0]);      // ajoute les 2 premiers livres dans la Library
library.addBook(books[1]);

// Ajouter les livres, tester les méthodes...
const myBook = [
    {
        id: "3",
        title: "Mon livre de cuisine",
        author: "Jano Waro",
        isbn: "123-456-789",
        status: "available"
    }
];

library.addBook(myBook);
//console.log(library.getBooks());
console.log(library.getBooks());

console.log(student.getInfo());
// "Student: Alice Dupont (STU001)"

console.log(librarian.getInfo());
// "Student: Alice Dupont (STU001)"

console.log();
console.log("Livre trouvé avec l'id=1 :");
console.log(library.findBookById("1"));

console.log();
console.log("Livre disponibles :");
console.log(library.getAvailableBooks());

console.log();
console.log("Livre emprunté :");
console.log(library.borrowBook("1", "student1"));