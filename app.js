// using map() to iterate over an array
const nums = [13, 87, 2, 89, 12, 4, 90, 63];
// multiply each num in nums by 2 
const numsTimesTwo = nums.map((num) => num * 2);
// console.log(numsTimesTwo); => [26, 174, 4, 178, 24, 8, 180, 126]

// array destructuring 
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];
// destructure first & second values into new variables
const [firstIngredient, secondIngredient] = pizzaToppings;
// console.log(firstIngredient, secondIngredient);

// object destructuring
const car = {
  make: 'Audi',
  model: 'Q5',
};
// create variables for make & model via the object
const { make, model } = car;
// console.log(make, model); 

// spread operator on arrays
const morePizzaToppings = ['Cheese', 'Sauce'];
// duplicate pizzaToppings using spread
const uncontroversialPizzaToppings = [...morePizzaToppings];
uncontroversialPizzaToppings.push('Olives');
// console.log(uncontroversialPizzaToppings);
// console.log(morePizzaToppings);

// spread operator on objects
const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};
// duplicate anotherCar using spread and change properties
const myCar = {...anotherCar};
myCar.make = 'Chevy';
myCar.model = 'Bolt';
// console.log(myCar);
// console.log(anotherCar);

// dynamic keys in objects
// define variable propertyName assigned to 'username'
const propertyName = 'username';
// Use `propertyName` as a dynamic key in `userProfile`. Assign it a relevant value.
const userProfile = {
    [propertyName]: 'sarahlib'
};
// console.log(userProfile);

// import & export to share code between different files in JS (instead of require/module.exports)

// NAMED exports ex:
// export const myNumber = 123;
// export const myString = 'Hello';

// DEFAULT exports ex:
// export default function superCoolFunction() {
//   /* ... */
// }

// importing named exports
// import { myNumber, myString } from './myData.js';

// importing default exports
// import superCoolFunction from './superCoolFunction.js';

// default parameters -- for when no value is passed during a function call
const defaultParameters = (noun = 'cat', adjective = 'orange') => {
    return `The ${noun} is ${adjective}.`;
}
// console.log(defaultParameters());
// console.log(defaultParameters('dog', 'spotted'));

// ternary operator conditional logic handling (boolean condition ? true expression : false expression)
const pizza = 'not tasty';
// pizza === 'tasty' ? console.log('yum') : console.log('yuck');

// boolean gates && (AND) || (OR)
// && returns first falsy value or last value -- falsy values include '' (empty strings), 0, null, undefined, NaN, and false -- everything else is considered truthy
// || returns first truthy value or last value -- helpful for setting fallback or default values
const localLangConfig = null;
const lang = localLangConfig || 'en';
// console.log(lang);

const savedUserTheme = 'dark';
const theme = savedUserTheme || 'light';
// console.log(theme);

// optional chaining
const adventurer = {
  name: 'Alice',
};

let cat = adventurer.cat?.name;
console.log(cat);