import {Person} from "./PersonModel";

export class Teacher extends Person{
    constructor(firstName: string, lastName: string, public courseTitle: string) {
        super(firstName, lastName);
    }

    teach() {
        return `${this.getFullName()} is teaching ${this.courseTitle}`;
    }
}