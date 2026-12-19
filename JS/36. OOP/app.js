
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log("My name is " + this.name);
    }
}


const student1 = new Student("Ali", 22);

const student2 = new Student("Ahmed", 24);

const student3 = new Student("Sara", 21);

console.log(student1)



/////  Encapsulation
class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    clearBalance() {
        this.#balance = 0
    }

    getBalance() {
        return this.#balance;
    }
}


const account = new BankAccount();

account.deposit(5000);

console.log(account.getBalance());

// console.log(account.#balance);




//////// Inheritance

class Animal {

    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(this.name + " is eating");
    }

    sleep() {
        console.log(this.name + " is sleeping");
    }
}


class Dog extends Animal {

    constructor(name, breed) {
        super(name);  ////Call the parent class constructor.


        this.breed = breed;
    }

    bark() {
        console.log(this.name + " is barking");
    }

     makeSound() {
        console.log("Woof Woof!");
    }
}

///// polymorphism

class Cat {

    makeSound() {
        console.log("Meow Meow!");
    }
}

class Cow {

    makeSound() {
        console.log("Moo Moo!");
    }
}


const dog = new Dog("Tommy", "German Shepherd");

dog.eat();
dog.sleep();
dog.bark();
console.log(dog.breed);



///// abstraction

class Car {

    start() {
        this.#checkEngine();
        console.log("Car started!");
    }

    #checkEngine() {
        console.log("Checking engine...");
    }
}

const car = new Car();

car.start();