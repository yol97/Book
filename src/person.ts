export abstract class Person {
    protected name: string;
    protected email: string;

    protected constructor(name: string, email: string) {
        this.name = name;
        this.email = email;
    }

    abstract getInfo():string;

    getEmail():string {
        return this.email;
    }
}



