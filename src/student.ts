import {Person} from "./person";

export class Student extends Person {
    studentId: string;

    constructor(name:string, email:string, studentId:string) {
        super(name, email);
        this.studentId = studentId;
    }

    getInfo():string {
        return `Student: ${this.name} (${this.studentId})`;
    }
}