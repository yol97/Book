import { Person } from "./person";

export class Librarian extends Person {
    employeeId: string;

    constructor(name:string, email:string, employeeId:string) {
        super(name, email);
        this.employeeId = employeeId;
    }

    getInfo(): string {
        return `Librarian: ${this.name} - Employee # ${this.employeeId}`;
    }
}