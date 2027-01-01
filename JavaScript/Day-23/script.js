// Rest parameter

function totalSum(num1, num2, ...args){
    let sum = 0;
    // if i want to sum of total number
   // sum = num1 + num2;
    for(let i in args){
        sum += args[i]; 
    }
    console.log(` The Sum is : ${sum}`);
}

totalSum(12,43,54,66);
totalSum(344,444,4,23);

// Spread Operator

let arr1 = [10,20,30,40,50];
let arr2 = [32,34,54,78];
let arr3 = [...arr1, ...arr2];
console.log(arr3);

// Object Literals

const user = {
  name: "Sakib",
  age: 21,
  isStudent: true,
  skills: ["HTML", "CSS", "JavaScript", "React"],
  address: {
    city: "Lucknow",
    country: "India"
  },
  // Method inside object
  greet: function() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

// Destructuring

let arr = ["sakib", 20 , "Lucknow"];

let [name,age,address] = arr;

console.log(name);
console.log(age);
console.log(address);


// Object Destructuring

let user1 = {
  name : "rehan",
  age : 30,
  add : "lucknow"
};

let {name:n , age:a, add} = user1;

console.log(n);
console.log(a);
console.log(add);

console.log("Day-29");
console.log("Day-30");
console.log("Day-31");
console.log("Day-32");
console.log("Day-33");
console.log("Day-34");
console.log("Day-35");
console.log("Day-36");
console.log("Day-37");
console.log("Day-38");
console.log("Day-39");
console.log("Day-40");
console.log("Day-41");
console.log("Day-42");
console.log("Day-43");
console.log("Day-44");
console.log("Day-45");
console.log("Day-46");
console.log("Day-47");
console.log("Day-48");
console.log("Day-49");
console.log("Day-50");
console.log("Day-51");
console.log("Day-52");
console.log("Day-53");
console.log("Day-54");
console.log("Day-55");
console.log("Day-56");
console.log("Day-57");
console.log("Day-58");
console.log("Day-59");
console.log("Day-60");
console.log("Day-61");
console.log("Day-62");
console.log("Day-63");
console.log("Day-64");
console.log("Day-65");
console.log("Day-66");
console.log("Day-67");
console.log("Day-68");
console.log("Day-69");
console.log("Day-70");
console.log("Day-71");
console.log("Day-72");
console.log("Day-73");
console.log("Day-74");
console.log("Day-75");
console.log("Day-76");
console.log("Day-77");
console.log("Day-78");
console.log("Day-79");
console.log("Day-80");
console.log("Day-81");
console.log("Day-82");
console.log("Day-83");
console.log("Day-84");
console.log("Day-85");
