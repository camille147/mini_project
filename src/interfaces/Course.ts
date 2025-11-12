import {Teacher} from "../models/TeacherModel";
import {Student} from "../models/StudentModel";

export interface Course {
    title: string;
    teacher: Teacher;
    students: Student[]

}