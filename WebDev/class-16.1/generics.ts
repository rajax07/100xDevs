// Let’s say you have a function that needs to return the first element of an array. 
//Array can be of type either string or integer.


type Input = number|string;
function firstElement(arr:Input[]){
    return arr[0];

}
const value = firstElement(["raja", "vayu"]);
// console.log(value.toUpperCase()); 
// here type checking is happening and ts is not smart enough.
// To figure out given this input it should return a string.

// Solution is Generics

// Generics allow you to write code that works with any data types while maintaining type safety.

function identity<T>(arg: T): T {
    return arg;
}

let output1 = identity<string>("myString"); // explicity writing type, <string>
let output2 = identity<number>(100);

output1.toUpperCase(); // no type error becoz output1 is string

// identity can be called with anything <T> add the syntax Generic.

// means identity can be called with generic value, in other words any value, like (arg: string | number) { could be string, number or anything

// Now, whoever is calling the function can tell identity is being called as string or number so on.

//  ------Solution to original problem-----
// function getFirstElement<T>(arr: T[]): T{ // T[]: type of array
//     return arr[0];
// }

// const el = getFirstElement(["harkiratSingh", "ramanSingh"]);
// const el2 = getFirstElement([1,2]);
// const el3 = getFirstElement([true, false]);
// console.log(el.toLowerCase())

