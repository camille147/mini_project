import {Teacher} from "./models/TeacherModel";
import {Student} from "./models/StudentModel";

console.log("=== EXERCICE 1 TESTS ===");

// Création des objets
const teacher = new Teacher("Alice", "Smith", "Mathematics");
const student1 = new Student("John", "Doe");
const student2 = new Student("Jane", "Doe");

// Ajouter des notes
student1.addGrade(15);
student1.addGrade(18);
student2.addGrade(12);
student2.addGrade(16);

// Afficher résultats
console.log(`${student1.getFullName()} average: ${student1.averageGrade}`);
console.log(`${student2.getFullName()} average: ${student2.averageGrade}`);

// Test méthode teach
console.log(teacher.teach());

