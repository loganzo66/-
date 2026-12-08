


class User{
    constructor(name, age){
        this.name = name
        this.age = age
    }
    getName(){
        return this.name
    }
}
let user = new User("Ислам", 18)
let user2 = new User("Ruha", 20)
let user3 = new User("Bers", 22)
console.log(user);
console.log(user2);
console.log(user3);


class Car{
    constructor(marka,model,year,color){
        this.marka = marka
        this.model = model
        this.year = year
        this.color = color
    }
    getMarka(){
        return this.marka
    }
    getColor(){
        return this.color
    }
    getInfoCar(){
        return `марка: ${this.marka}, модель: ${this.model}, год: ${this.year}, цвет: ${this.color}`
    }
}
let car = new Car("bmw", "m5", 2019, "white")
let car2 = new Car("mercedes", "e63", 2020, "black")
let car3 = new Car("audi", "r8", 2022, "green")
let car4 = new Car("porsche", "911", 2018, "white")
console.log(car.getMarka());
console.log(car.getColor());
console.log(car.getInfoCar());



