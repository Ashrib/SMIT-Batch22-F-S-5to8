
////// apply , call , bind

const person1 = {
    name: "user1",
    age: 20,
}

const person2 = {
    name: "user2",
    age: 22
}
const person3 = {
    name: "user3",
    age: 23
}



function greet(city, street){
    console.log(`hello ${this.name} from ${city}`)
}

// greet.apply(person1,[ "karachi", "streetA"])
// greet.apply(person2, ["lahore"])


// greet.call(person1, "a", "b", "c")


/// bind
let newFunction = greet.bind(person3, "khi");
newFunction()

