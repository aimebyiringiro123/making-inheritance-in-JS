//inheritance = allow a new class to inherit properties and method from an existing class(parent->child)
//              helps with code reusability

class animal{
    alive = true

    eat(){
        console.log(`this ${this.name} is eating`)
    }

    sleep(){
        console.log(`this ${this.name} is sleeping`)
    }
}

class rabbit extends animal{
    name = "rabbit"
    run(){
        console.log(`${this.name} run very faster`)
    }
}

class fish extends animal{
    name = "fish"
    swim(){
        console.log(`${this.name} swim in the water`)
    }
}

class lion extends animal{
    name = "lion"
}

const rabbit1 = new rabbit();
const fish1 = new fish();
const lion1 = new lion();

console.log(`the animal is ${rabbit1.alive}`);

rabbit1.eat();
lion1.sleep()
rabbit1.run();
fish1.swim()

console.log("=====================================")
console.log();



//============================================================

//super = is keyword used in class to call the constructor or access the properties and methods of a parent(super class)
//        this = this object
//        super = the parent


class Car{
    constructor(model, year, color){
        this.model = model;
        this.year = year;
        this.color = color
    }

    move(speed){
        console.log(`${this.model} moves at speed of ${speed}km/h`)
    }
}

class Toyota extends Car{
    constructor(model, year, color, country, runSpeed){
        super(model, year, color);    
        this.country = country;
        this.runSpeed = runSpeed;
    }

    run(){
        console.log(`this ${this.model} can run`);
        super.move(this.runSpeed);
    }
}

class Kia extends Car{
    constructor(model, year, color, runSpeed){
        super(model, year, color); 
        this.runSpeed = runSpeed;     
    }
    run(){
        super.move(this.runSpeed)  
    }
}

class Benz extends Car{
    constructor(model, year, color, runSpeed){
        super(model, year, color);
        this.runSpeed = runSpeed;
    }
    run(){
        console.log(`this ${this.model} can run`);
        super.move(this.runSpeed);
    }
}

const toyota = new Toyota("supra", 2025, "black", "Japan",234);
const kia = new Kia("k7", 2019, "red", 125);
const benz = new Benz("compressor", 2024, "white", 300);

console.log(toyota.model)
console.log(`${toyota.model} is made in ${toyota.country}`)
console.log()

toyota.run()
console.log()

kia.run()
console.log()

benz.run()