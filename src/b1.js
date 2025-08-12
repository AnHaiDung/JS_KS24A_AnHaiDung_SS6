class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`Width:${this.width},height:${this.height}`);
    }
}
let res = new Rectangle("hinhchunhat", 5, 10);
console.log(res.getName());
res.getSize();
export {};
//# sourceMappingURL=b1.js.map