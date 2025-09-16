
console.log('--- Modern JavaScript Syntax Lab Outputs ---\n');

/* ========== Exercise 1: map() ========== */
console.log('Exercise 1: map()');
const nums = [13, 87, 2, 89, 12, 4, 90, 63];

const numsTimesTwo = nums.map(n => n * 2);

console.log('numsTimesTwo ->', numsTimesTwo);
console.log('Expected: [26, 174, 4, 178, 24, 8, 180, 126]\n');




/* ========== Exercise 2: Array destructuring ========== */
console.log('Exercise 2: Array destructuring');
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

const [firstIngredient, secondIngredient] = pizzaToppings;

console.log('firstIngredient ->', firstIngredient);
console.log('secondIngredient ->', secondIngredient);
console.log('Expected: Pineapple, Olives\n');




/* ========== Exercise 3: Object destructuring ========== */
console.log('Exercise 3: Object destructuring');
const car = {
  make: 'Audi',
  model: 'Q5',
};
const { make, model } = car;

console.log('make ->', make);
console.log('model ->', model);
console.log('Expected: Audi, Q5\n');





/* ========== Exercise 4: Spread operator on arrays ========== */
console.log('Exercise 4: Spread operator (arrays)');
const morePizzaToppings = ['Cheese', 'Sauce'];

const uncontroversialPizzaToppings = [...morePizzaToppings];

console.log('uncontroversialPizzaToppings ->', uncontroversialPizzaToppings);
console.log('Expected: [\'Cheese\', \'Sauce\']\n');




/* ========== Exercise 5: Spread operator on objects ========== */
console.log('Exercise 5: Spread operator (objects)');
const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};
const myCar = { ...anotherCar };
myCar.make = 'Honda';
myCar.model = 'Civic';

console.log('anotherCar ->', anotherCar); 
console.log('myCar ->', myCar);           
console.log("Expected: anotherCar { make: 'Toyota', model: 'RAV4' }");
console.log("          myCar { make: 'Honda', model: 'Civic' }\n");




/* ========== Exercise 6: Dynamic keys in objects ========== */
console.log('Exercise 6: Dynamic keys');
const propertyName = 'username';

const userProfile = {
  [propertyName]: 'student123',
  age: 20,
};
console.log('userProfile ->', userProfile);
console.log("Expected: { username: 'student123', age: 20 }\n");




/* ========== Exercise 7: Import and export (requires separate files) ========== */
console.log('Exercise 7: Import & Export (see below for instructions)');
console.log('This exercise uses two separate files: exportingFile.js and importingFile.js.');
console.log('Run: node importingFile.js (after creating files and setting "type": "module" in package.json).\n');





/* ========== Exercise 8: Default parameters ========== */
console.log('Exercise 8: Default parameters');

function describe(noun = 'cat', adjective = 'orange') {
  console.log(`The ${noun} is ${adjective}.`);
}
describe(); 

describe('dog', 'happy'); 

console.log('Expected: "The cat is orange." and "The dog is happy."\n');




/* ========== Exercise 9: Ternary operator ========== */
console.log('Exercise 9: Ternary operator');
const pizza = 'tasty';
const taste = pizza === 'tasty' ? 'yum' : 'yuck';
console.log('taste ->', taste);
console.log('Expected: yum\n');




/* ========== Exercise 10: Boolean gates / default via || ========== */
console.log('Exercise 10: Boolean gates / default values');

const localLangConfig = null; 
const lang = localLangConfig || 'en';
console.log('lang ->', lang); 


const savedUserTheme = null; 
const theme = savedUserTheme || 'light';
console.log('theme ->', theme);
console.log("Expected: lang 'en', theme 'light' (with the provided nulls)\n");




/* ========== Exercise 11: Optional chaining ========== */
console.log('Exercise 11: Optional chaining');
const adventurer = {
  name: 'Alice',
};

console.log('adventurer.cat?.age ->', adventurer.cat?.age); 
console.log('Expected: undefined\n');

console.log('--- End of Lab ---');
