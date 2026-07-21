// number, boolean, string, null, undefined

// function greet(firstname: string){
//     console.log("Hello " + firstname);
// }
// greet("harkirat");


// function sums (a:number, b:number){
//     return a + b;
// }
// console.log(sums (1, 2));


function sum (a:number, b:number){
    return a + b;
}
let x = 1; // type inference
let y = 2;

console.log(sum (x, y));

// Write a function first_element
// that takes an array as input,
// return the first element if it exists.
// if it doesn't exists, then returns null


// ## avoid using any, then you are not specify the type 
function first_element(arr: number[]){
    if(arr.length>0) {
        return arr[0] ?? null; // just to make sure it should be undefined
    }
    return null // 

}
let a = first_element([]); // return type is: number | null

// Composite  type
let r: number | string = 1; // r has compostie type number or string

r = "adfiejg";

r = 154816;

// If it is not a composite type
let p: number = 1;

p = 4644;

// p = "diohgor" // throw error becoz composite type is number

// ## return type of funtion is type inferior if you are adding two number, then you don't have to tell
// ## if you want you can explicit it as well

