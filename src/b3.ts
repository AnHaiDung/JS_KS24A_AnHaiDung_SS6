//method
class Animal{
    name: string;
    constructor(name:string){
        this.name = name;
    }
    move():void{
        console.log("run");
    }
}

let dog = new Animal("Dog");
dog.move();
//abstract method
abstract class Animal2{
    name: string;
    constructor(name:string){
        this.name = name;
    }
    abstract sound():void;

}
class Dog extends Animal2{
    sound(): void {
        console.log("wof")
    }
}
let dog2 = new Dog("Dog");
dog2.sound();