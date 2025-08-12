interface IAnimal{
    name: string;
    age: number;
    category: string;
    sound(): string;
    getDetail(): string;
    move(): string;
    feed(): string;
}

abstract class Animal implements IAnimal {
    name: string;
    age: number;
    category: string;
    constructor(name: string,age: number,category:string){
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound(): string{
        return "Sound"
    }
    getDetail(): string{
        return `name:${this.name},age: ${this.age},category${this.category}`
    }
    abstract move(): string;
    feed(): string{
        return "Feed";
    }
}

class Mammal extends Animal{
    furColor:string;
    constructor(name: string, age: number, category: string, furColor: string) {
        super(name, age, category);
        this.furColor = furColor;
    }
    move(): string {
        return "chay";
    }
}

class Bird   extends Animal{
    wingSpan :number;
    constructor(name: string, age: number, category: string, wingSpan: number) {
        super(name, age, category);
        this.wingSpan = wingSpan;
    }
    move(): string {
        return "bay";
    }
}

class Reptile extends Animal{
    venomous:boolean;
     constructor(name: string, age: number, category: string, venomous: boolean) {
        super(name, age, category);
        this.venomous = venomous;
    }
    move(): string {
        return "bo";
    }
}

class Zookeeper {
    careForAnimal(animal: Animal):void {
        console.log(animal.name);
    }
    report(animal: Animal):void {
        console.log(animal.name);
    }
}