//test for capitalize function which takes string and returns first letter capitalized

import { capitalize } from "./index";

test ("capitalize first letter of string" ,() => {
    expect (capitalize("hello")).toBe("Hello");
})


//test for reverseString function which takes a string and returns it reversed.

import { reverseString } from "./index";

test ("reverse string" ,() => {
    expect (reverseString("hello")).toBe("olleh");
})

//test for A calculator object that contains functions for the basic operations: add, subtract, divide, and multiply. 
// Each of these functions should take two numbers and return the correct calculation.

import { calculator } from "./index";

test ("calculator add", () => {
    expect (calculator.add(2, 3)).toBe(5); 
})

test ("calculator subtract", () => {
    expect (calculator.subtract(5, 2)).toBe(3); 
})

test ("calculator divide", () => {
    expect (calculator.divide(10, 2)).toBe(5); 
})

test ("calculator multiply", () => {
    expect (calculator.multiply(4, 5)).toBe(20); 
})


//test for caesarcipher function that takes a string and a number and 
// returns the string with each letter shifted by the number of positions in the alphabet.

import { caesarcipher } from "./index";

test ("caesarcipher with text wrapping", () => {
    expect (caesarcipher("xyz", 3)).toBe("abc");
})

test ("caesarcipher with case preservation",()=> {
    expect (caesarcipher("Hello", 3)).toBe("Khoor");
})

test ("caesarcipher with punctuation", () => {
    expect(caesarcipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
})

//test for An analyzeArray function that takes an array of numbers and 
// returns an object with the following properties: average, min, max, and length.

import { analyzeArray } from "./index";

test ("analyzeArray returns correct object with avg, min, max, length", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
});
