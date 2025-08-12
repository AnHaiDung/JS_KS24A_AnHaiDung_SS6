interface Geometry {
    calculateArea():number
    calculatePerimeter():number;
}

class Circle implements Geometry{
    private radius:number;

    constructor(radius:number){
        this.radius = radius
    }
    calculateArea():number{
        return 3.14*this.radius*this.radius;
    }
    calculatePerimeter(): number {
        return 2*3.14*this.radius;
    }
}

class Rectangle implements Geometry{
    private width:number;
    private height: number;
    constructor(width:number,height: number){
        this.width=width;
        this.height = height;
    }
    calculateArea(): number {
        return this.width*this.height;
    }
    calculatePerimeter(): number {
        return 2*(this.width+this.height);
    }
}

let circle = new Circle(10);
console.log(circle.calculateArea());
console.log(circle.calculatePerimeter());
let rectangle = new Rectangle(3,6);
console.log(rectangle.calculateArea());
console.log(rectangle.calculatePerimeter())