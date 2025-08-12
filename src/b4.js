class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return 3.14 * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * 3.14 * this.radius;
    }
}
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
let circle = new Circle(10);
console.log(circle.calculateArea());
console.log(circle.calculatePerimeter());
let rectangle = new Rectangle(3, 6);
console.log(rectangle.calculateArea());
console.log(rectangle.calculatePerimeter());
export {};
//# sourceMappingURL=b4.js.map