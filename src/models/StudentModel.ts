import {Person} from "./PersonModel";

export class Student extends Person{

    private _grades: number[] = [];

    constructor(firstName: string, lastName: string, grades: number[] = []) {
        super(firstName, lastName);
        this._grades = grades;
    }

    get averageGrade() {
        let length: number = this._grades.length;
        let totalGrades = 0;
        for (let i = 0; i < length; i++) {
            totalGrades += this._grades[i];
        }
        return totalGrades/length;
    }

    addGrade(note: number): void {
        this._grades.push(note);
    }
}