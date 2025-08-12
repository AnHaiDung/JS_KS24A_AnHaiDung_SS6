class Student {
    id;
    name;
    constructor(name, id) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let allStudent = [];
class Classroom {
    student;
    constructor() {
        this.student = [];
    }
    showStudents() {
        this.student.forEach(student => {
            console.log(`id:${student.getId()},name:${student.getName()}`);
        });
    }
    addStudent(students) {
        this.student.push(students);
    }
    filterStudent(id) {
        return this.student.filter(student => student.getId() === id);
    }
    addStudentInClass(id) {
        let index = allStudent.findIndex(student => student.getId() === id);
        if (index === -1) {
            console.log("khong thay hoc sinh");
            return;
        }
        const [student] = allStudent.splice(index, 1);
        if (student) {
            this.student.push(student);
        }
    }
}
allStudent.push(new Student("An", 1));
allStudent.push(new Student("Bình", 2));
allStudent.push(new Student("Cường", 3));
allStudent.push(new Student("Dũng", 4));
allStudent.push(new Student("Hà", 5));
allStudent.push(new Student("Lan", 6));
let class1 = new Classroom();
let class2 = new Classroom();
class1.addStudentInClass(3);
class1.addStudentInClass(6);
class1.showStudents();
export {};
//# sourceMappingURL=b6.js.map