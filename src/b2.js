class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        return this.type;
    }
}
class PartimeJob extends Job {
    workingHour;
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    calculateSalary() {
        return 10000000;
    }
}
let ParttimeJob = new PartimeJob("parttime", 10000);
let full = new FulltimeJob("fulltime");
console.log(ParttimeJob.calculateSalary());
console.log(full.calculateSalary());
export {};
//# sourceMappingURL=b2.js.map