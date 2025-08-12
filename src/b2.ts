abstract class Job {
    type: string;
    constructor(type:string){
        this.type = type;
    }
    printType(){
        return this.type;
    }
    abstract calculateSalary():number
}

class PartimeJob extends Job{
    workingHour:number;
    constructor(type:string,workingHour:number){
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary(): number {
        return 30000*this.workingHour;
    }
}

class FulltimeJob extends Job{
    calculateSalary(): number {
        return 10000000;
    }
}

let ParttimeJob = new PartimeJob("parttime",10000);
let full = new FulltimeJob("fulltime");
console.log(ParttimeJob.calculateSalary());
console.log(full.calculateSalary());