import {Student} from "./StudentModel";
import {Course} from "../interfaces/Course"
import {Teacher} from "./TeacherModel";

export class SchoolCourse implements Course {

    title: string;
    teacher: Teacher;
    students: Student[] = [];

    constructor(title: string, teacher: Teacher) {
        this.title = title;
        this.teacher = teacher;
    }

    addStudent(student: Student) {
        this.students.push(student);
    }

    averageGrade(): number {
        if (this.students.length === 0) {
            return 0;
        }
        const total = this.students.reduce((sum, s) => sum + s.averageGrade, 0);
        return total / this.students.length;
    }
}