"use strict";

// Declaring Variables
// old way
console.group("Declaring Variables");

var height;
console.log(height); // undefined
// new way
let width;

console.log(width);

console.groupEnd();

console.group("Initializing Variables");

height = 180; // assigning value to height
console.log(height); // 180
width = 75; // assigning value to width
console.log(width); // 75

console.groupEnd();

// Declaration and strict mode
// for notes only
 /**
  * JavaScript had some major changes introduced in 2009 and 2015. 
  * Most of these changes extended the language syntax with new elements, 
  * but some of them concerned only the operation of the JavaScript interpreters. 
  * Often it was about clarifying the interpreters' behavior in potentially erroneous situations, 
  * such as in cases of variable initialization without any prior declaration.
  * 
  * Let's look at an example:
  * 
  * height = 180;
  * console.log(height); // -> 180
  * 
  * At first glance, you can see that we’ve forgotten to declare the variable height. 
  * The original JavaScript syntax allowed for such negligence, 
  * and at the moment of initialization it made this declaration for us. 
  * It seems like quite a good solution, 
  * but unfortunately it can sometimes lead to ambiguous and potentially erroneous situations 
  * (we’ll say a few more words about it while discussing the scope).
  * 
  * Let's modify our example:
  * 
  * "use  strict";
  * height  =  180;  //  ->  Uncaught  ReferenceError:  height  is  not  defined
  * console.log(height);
  * 
  * At the beginning of our code, we’ve added "use strict";. 
  * This statement has radically changed the behavior of the interpreter. 
  * Why? We use it when we want to force the interpreter to behave according to modern JavaScript standards. 
  * So, as long as you aren’t running some really old code, you should always use it. 
  * And this time, using a variable without its previous declaration is treated as an error.
  * The sentence "use strict"; must be placed at the very beginning of the code. 
  * It will cause the interpreter to deal with the rest of the code using strict mode, 
  * which is the modern JavaScript standard. 
  * All further examples in our course will be prepared to work in this mode by default, 
  * even if "use strict"; does not always appear at the beginning of the code.
  * 
  */

// Changing vaiable value
console.group("Changing Variable Value");

height = 190; // reassigning value to height
console.log(height); // 190
width = 80; // reassigning value to width
console.log(width); // 80

console.groupEnd();

// Changing Variabel Type
console.group("Chaning Variabel Type");

height = "one hundred eighty"; // changing type to string
console.log(height); // "one hundred eighty"

// conversion
let heightNumber = 180;
let resultJoin = height + heightNumber; // concatenation
console.log(resultJoin); // "one hundred eighty180"

console.groupEnd();

// Constants
console.group("Constants");

const piNumber = 3.14; // declaring a constant
console.log(piNumber);

// Constants cannot be reassigned and delcaring without initialization

console.groupEnd();

// avoid Shadowing variable like this below

// let count;
// count = 35;
// function testFunction() {
//     let count = 25;
//     console.log(count)
//     {
//         let count = 15;
//         console.log(count);
//     }
//     console.log(count);
// }
// testFunction();
// console.log(count);

// This about Scope of Variable
let counterGlobal; // this is Global variable
console.log(counterGlobal); // undefined

{
    counterGlobal = 1; // updated 1 value to global variable
    let counterLocal = 2; // this is a local variable
    console.log(counterGlobal);
    {
        // nested local
        console.log(counterLocal);
    }

}

// Notes :
/**
 * Will the variables declared using var always, regardless of the place of declaration, be global? Definitely not. 
 * The problem is that var ignores ordinary program blocks, treating them as if they do not exist. 
 * So in what situation can we declare a local variable using var? Only inside a function. 
 */

counterGlobal = counterGlobal + 2; // now global variable had 1, addition by 2 the value will be 3
console.log(counterGlobal); // 3

console.log(counterLocal); // access counterLocal will generate Reference Error because it is local variable

// This is about Literal

// let year = 1994;
// console.log(typeof year);