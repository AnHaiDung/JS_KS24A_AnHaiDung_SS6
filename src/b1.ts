abstract class Shape {
    name: string;
    constructor(name: string){
        this.name = name;
    }
    getName(){
        return this.name;
    }
    abstract getSize():void;
}

class Rectangle extends Shape {
    width: number;
    height: number;
    constructor(name:string,width:number,height:number){
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize():void {
        console.log(`Width:${this.width},height:${this.height}`);
    }
}

let res = new Rectangle("hinhchunhat",5,10);
console.log(res.getName());
res.getSize();