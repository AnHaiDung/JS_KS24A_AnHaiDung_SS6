class Vehicle {
    speed;
    constructor(speed) {
        this.speed = speed;
    }
    slowDown() {
        this.speed -= 18;
        return this.speed;
    }
    speedUp() {
        this.speed += 36;
        return this.speed;
    }
    stop() {
        this.speed = 0;
        return this.speed;
    }
}
let car = new Vehicle(0);
console.log(car.speedUp);
console.log(car.slowDown);
console.log(car.stop);
export {};
//# sourceMappingURL=b5.js.map