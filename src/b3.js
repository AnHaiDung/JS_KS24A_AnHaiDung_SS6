//method
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    move() {
        console.log("run");
    }
}
let dog = new Animal("Dog");
dog.move();
//abstract method
class Animal2 {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Dog extends Animal2 {
    sound() {
        console.log("wof");
    }
}
let dog2 = new Dog("Dog");
dog2.sound();
export {};
//# sourceMappingURL=b3.js.map