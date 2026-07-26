// 1.
// const expense = {food: [10, 20, 30], travel: [5, 15], bills: [40, 60]};
// const ans = {};

// for(let [keys, vlaues] of Object.entries(expense)){
//     ans[keys] = vlaues.reduce((acc, curr) => acc + curr, 0);
// }
// console.log(ans);
// output : { food: 60, travel: 20, bills: 100 }


// 2.
// const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

// const count = {};

// for(const fruit of fruits){ //
//   if(count[fruit]){
//     count[fruit]++; 
//   }else{
//     count[fruit] = 1;
//   }
// }
// console.log(count);


// 3.
// const obj1 = { a: "x", b: "y", c: "z" };

// const swapped = {};

// for(const [keys, values] of Object.entries(obj1)){
//   swapped[values] = keys;
// }
// console.log(swapped);


// 4.

// const obj1 = { a: 10, b: 50, c: 20 };

// function largKey(obj1) {
//   let largestKey = '';
//   let largestValue = -Infinity; //Assume the largest value is the smallest possible number

//   for (const [key, value] of Object.entries(obj1)) {
//     if (value > largestValue) {
//       largestValue = value;
//       largestKey = key;
//     }
//   }

//   return largestKey;
// }
// console.log(largKey(obj1));

