class Animal {
    name;
    age;
    category;
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return "Sound";
    }
    getDetail() {
        return `name:${this.name},age: ${this.age},category${this.category}`;
    }
    feed() {
        return "Feed";
    }
}
class Mammal extends Animal {
    furColor;
    constructor(name, age, category, furColor) {
        super(name, age, category);
        this.furColor = furColor;
    }
    move() {
        return "chay";
    }
}
class Bird extends Animal {
    wingSpan;
    constructor(name, age, category, wingSpan) {
        super(name, age, category);
        this.wingSpan = wingSpan;
    }
    move() {
        return "bay";
    }
}
class Reptile extends Animal {
    venomous;
    constructor(name, age, category, venomous) {
        super(name, age, category);
        this.venomous = venomous;
    }
    move() {
        return "bo";
    }
}
class Zookeeper {
    careForAnimal(animal) {
        console.log(animal.name);
    }
    report(animal) {
        console.log(animal.name);
    }
}
export {};
//# sourceMappingURL=btth.js.map