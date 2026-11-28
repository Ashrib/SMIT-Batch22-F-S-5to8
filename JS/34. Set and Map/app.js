//// Map
let john = { name: "John" };
let ben = { name: "Ben" };

let map = new Map();

map.set("a", "abc");
map.set(1, "xyz");
map.set(true, "boolean");
map.set(john, [1,2,3]);

console.log(map)
console.log(map.get(1))
console.log(map.get(true))
console.log(map.size)
console.log(map.keys())
console.log(map.values())
console.log(map.entries())

// map.has(1)
// map.delete(true)


let recipeMap = new Map([
  ['cucumber', 500],
  ['tomatoes', 350],
  ['onion',    50],
]);

for (let vegetable of recipeMap.keys()) {
  console.log(vegetable); // cucumber, tomatoes, onion
}

for (let amount of recipeMap.values()) {
  console.log(amount); // 500, 350, 50
}

for (let entry of recipeMap) { // the same as of recipeMap.entries()
  console.log(entry); // cucumber,500 (and so on)
}

//// Set
let mySet = new Set();
// visits, some users come multiple times
mySet.add(1);
mySet.add(2);
mySet.add(3);
mySet.add(1);
mySet.add(2);

console.log(mySet);


let set = new Set(["oranges", "apples", "bananas"]);
