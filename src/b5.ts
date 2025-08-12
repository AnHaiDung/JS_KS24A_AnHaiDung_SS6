interface changeSpeed{
    speedUp():number;
    slowDown():number
    stop():number;
}

class Vehicle implements changeSpeed {
    private speed:number;
    constructor(speed:number){
        this.speed = speed;
    }
    slowDown():number{
        this.speed -=18;
        return this.speed;
    }

    speedUp(): number {
        this.speed +=36;
        return this.speed;
    }

    stop(): number {
        this.speed = 0;
        return this.speed;
    }
}

let car = new Vehicle(0);

console.log(car.speedUp);
console.log(car.slowDown);
console.log(car.stop);