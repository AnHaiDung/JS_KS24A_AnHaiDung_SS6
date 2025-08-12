class Student {
    private id: number;
    private name: string;
    constructor(name:string,id:number){
        this.id=id;
        this.name=name;
    }
    getId(): number{
        return this.id;
    }
    getName(): string{
        return this.name;
    }
    setName(name: string):void{
        this.name = name;
    }
}

let allStudent: Student[] = [];

class Classroom{
    student: Student[];
    constructor(){
        this.student = [];
    }
    showStudents():void{
        this.student.forEach(student=>{
            console.log(`id:${student.getId()},name:${student.getName()}`);
        });
    }
    addStudent(students:Student):void{
        this.student.push(students);
    }
    filterStudent(id:number):Student[]{
        return this.student.filter(student=>student.getId()===id);
    }
    addStudentInClass(id:number):void{
        let index = allStudent.findIndex(student =>student.getId()===id);
        if (index===-1) {
            console.log("khong thay hoc sinh");

        }
        const[student]=allStudent.splice(index,1);
        if (student) {
            this.student.push(student);
        }
    }
    removeStudent(id:number):void{
        let index = this.student.findIndex(student=>student.getId()===id);
        if (index===-1) {
            console.log("khong thay hoc sinh");

        }
        const [removeStudent] = this.student.splice(index,1);
        if (removeStudent) {
            allStudent.push(removeStudent);
        }
    }
    editStudent(id:number,newName:string):void{
        let student = this.student.find(student => student.getId()===id);
        if(!student){
            console.log("khong thay hoc sinh");

        }
        student?.setName(newName);
    } 
}

allStudent.push(new Student("An",1));
allStudent.push(new Student("Bình",2));
allStudent.push(new Student("Cường",3));
allStudent.push(new Student("Dũng",4));
allStudent.push(new Student("Hà",5));
allStudent.push(new Student("Lan",6));

let class1 = new Classroom();
let class2 = new Classroom();

class1.addStudentInClass(3);
class1.addStudentInClass(6);
class1.showStudents();
class1.removeStudent(6);
class1.showStudents();
class1.editStudent(3,"Hoàn 36");
