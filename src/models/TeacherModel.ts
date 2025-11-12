import {Person} from "./PersonModel";

export class Teacher extends Person{

    teach(courseTitle: string) {
        console.log(`${this.getFullName()} is teaching ${courseTitle}`) ;
    }
}